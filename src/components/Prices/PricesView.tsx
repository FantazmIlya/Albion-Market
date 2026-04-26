import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { formatSilver } from '../../services/arbitrage';
import { CITIES, CITY_COLORS, ITEM_NAMES } from '../../constants/items';
import { getItemIconUrl } from '../../services/albionApi';
import { cn } from '../../utils/cn';
import { MarketPrice } from '../../types';
import { formatDistanceToNow } from 'date-fns';
import { ru } from 'date-fns/locale';

const DISPLAY_CITIES = CITIES.filter(c => c !== 'Black Market');

export default function PricesView() {
  const { prices } = useStore();
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  // Get unique items from prices
  const uniqueItems = useMemo(() => {
    const items = new Set<string>();
    prices.forEach(p => items.add(p.item_id));
    return Array.from(items).sort();
  }, [prices]);

  const filteredItems = useMemo(() => {
    if (!search.trim()) return uniqueItems;
    const q = search.toLowerCase();
    return uniqueItems.filter(id => {
      const name = ITEM_NAMES[id] || id;
      return name.toLowerCase().includes(q) || id.toLowerCase().includes(q);
    });
  }, [uniqueItems, search]);

  // Get prices for selected item grouped by city
  const itemPricesByCity = useMemo(() => {
    if (!selectedItem) return {};
    const byCity: Record<string, MarketPrice[]> = {};
    prices
      .filter(p => p.item_id === selectedItem)
      .forEach(p => {
        if (!byCity[p.city]) byCity[p.city] = [];
        byCity[p.city].push(p);
      });
    return byCity;
  }, [selectedItem, prices]);

  const displayItem = selectedItem || filteredItems[0];

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Поиск предмета..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-9 py-2.5 rounded-xl text-sm
            bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700
            text-gray-900 dark:text-white placeholder-gray-400
            focus:outline-none focus:border-amber-400 transition-colors"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Item List */}
        <div className="lg:col-span-1 rounded-2xl bg-white dark:bg-gray-800/80 
          border border-gray-200/60 dark:border-gray-700/50 overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-gray-700/50">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Предметы ({filteredItems.length})
            </p>
          </div>
          <div className="overflow-y-auto max-h-[600px] divide-y divide-gray-100 dark:divide-gray-700/50">
            {filteredItems.length === 0 ? (
              <div className="p-8 text-center text-gray-400 text-sm">Ничего не найдено</div>
            ) : (
              filteredItems.slice(0, 100).map(itemId => {
                const name = ITEM_NAMES[itemId] || itemId;
                const itemPrices = prices.filter(p => p.item_id === itemId);
                const minPrice = Math.min(...itemPrices.map(p => p.sell_price_min).filter(p => p > 0));
                const isSelected = selectedItem === itemId || (!selectedItem && itemId === filteredItems[0]);

                return (
                  <button
                    key={itemId}
                    onClick={() => setSelectedItem(itemId)}
                    className={cn(
                      'w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors',
                      isSelected && 'bg-amber-50 dark:bg-amber-900/20 border-r-2 border-amber-500'
                    )}
                  >
                    <img
                      src={getItemIconUrl(itemId, 40)}
                      alt={name}
                      className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex-shrink-0"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-gray-900 dark:text-white truncate">{name}</p>
                      <p className="text-[10px] text-gray-400">{itemId}</p>
                    </div>
                    {isFinite(minPrice) && (
                      <p className="text-xs font-medium text-amber-600 dark:text-amber-400 flex-shrink-0">
                        {formatSilver(minPrice)}
                      </p>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Price Matrix */}
        <div className="lg:col-span-2 space-y-4">
          {displayItem ? (
            <>
              {/* Item Header */}
              <div className="flex items-center gap-4 p-5 rounded-2xl 
                bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
                <img
                  src={getItemIconUrl(displayItem, 60)}
                  alt={ITEM_NAMES[displayItem] || displayItem}
                  className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-gray-700"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                    {ITEM_NAMES[displayItem] || displayItem}
                  </h3>
                  <p className="text-sm text-gray-400">{displayItem}</p>
                </div>
              </div>

              {/* Price Table */}
              <div className="rounded-2xl bg-white dark:bg-gray-800/80 
                border border-gray-200/60 dark:border-gray-700/50 overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-gray-700/50">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Цены по городам
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-700/50">
                        <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400">Город</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400">Мин. продажа</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400">Макс. покупка</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400">Спред</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400">Обновлено</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                      {DISPLAY_CITIES.map(city => {
                        const cityPrices = itemPricesByCity[city] || [];
                        const best = cityPrices.sort((a, b) => {
                          if (a.sell_price_min > 0 && b.sell_price_min > 0) return a.sell_price_min - b.sell_price_min;
                          return 0;
                        })[0];

                        const sellMin = best?.sell_price_min || 0;
                        const buyMax = best?.buy_price_max || 0;
                        const spread = sellMin > 0 && buyMax > 0 ? sellMin - buyMax : 0;
                        const color = CITY_COLORS[city] || '#6B7280';
                        const updatedAt = best?.sell_price_min_date;

                        return (
                          <motion.tr
                            key={city}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="hover:bg-gray-50/50 dark:hover:bg-gray-700/20 transition-colors"
                          >
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                                <span className="text-sm font-medium text-gray-900 dark:text-white">{city}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <span className={cn(
                                'text-sm font-medium',
                                sellMin > 0 ? 'text-gray-900 dark:text-white' : 'text-gray-300 dark:text-gray-600'
                              )}>
                                {sellMin > 0 ? formatSilver(sellMin) : '—'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <span className={cn(
                                'text-sm font-medium',
                                buyMax > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-300 dark:text-gray-600'
                              )}>
                                {buyMax > 0 ? formatSilver(buyMax) : '—'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              {spread > 0 ? (
                                <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                                  {formatSilver(spread)}
                                </span>
                              ) : <span className="text-gray-300 dark:text-gray-600 text-sm">—</span>}
                            </td>
                            <td className="px-4 py-3 text-right text-xs text-gray-400">
                              {updatedAt
                                ? formatDistanceToNow(new Date(updatedAt), { addSuffix: true, locale: ru })
                                : '—'}
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 rounded-2xl
              bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
              <div className="text-4xl mb-3">💹</div>
              <p className="text-gray-500 dark:text-gray-400">Выберите предмет для просмотра цен</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
