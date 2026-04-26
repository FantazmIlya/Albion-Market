import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CITIES, CITY_COLORS, POPULAR_ITEMS } from '../data/items';
import { formatSilver, getDataAge } from '../services/arbitrage';
import { MarketPrice } from '../types';
import { ItemIcon } from './ItemIcon';

type ViewMode = 'table' | 'grid';

export function PricesTab() {
  const { state } = useApp();
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');

  const cities = CITIES.filter(c => c !== 'Black Market');

  // Get prices for an item+city pair
  const getPrice = (itemId: string, city: string): MarketPrice | undefined => {
    return state.prices.find(p => p.item_id === itemId && p.city === city && p.quality === 1);
  };

  const filteredItems = POPULAR_ITEMS.filter(item => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex gap-2 flex-wrap items-center">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Поиск предмета..."
          className="flex-1 min-w-[180px] px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400/50"
        />

        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400/50"
        >
          <option value="all">Все категории</option>
          <option value="resources">Ресурсы</option>
          <option value="weapons">Оружие</option>
          <option value="armor">Броня</option>
          <option value="food">Еда</option>
          <option value="potions">Зелья</option>
          <option value="bags">Сумки</option>
        </select>

        <div className="flex border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">
          {(['table', 'grid'] as ViewMode[]).map(mode => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-2 text-xs font-medium transition-all ${
                viewMode === mode
                  ? 'bg-orange-500 text-white'
                  : 'bg-white/70 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/10'
              }`}
            >
              {mode === 'table' ? '≡ Таблица' : '⊞ Сетка'}
            </button>
          ))}
        </div>
      </div>

      {state.isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-gray-500">Загрузка данных...</p>
          </div>
        </div>
      ) : viewMode === 'table' ? (
        <PriceTable items={filteredItems} cities={cities} getPrice={getPrice} />
      ) : (
        <PriceGrid items={filteredItems} cities={cities} getPrice={getPrice} />
      )}
    </div>
  );
}

interface PriceTableProps {
  items: typeof POPULAR_ITEMS;
  cities: string[];
  getPrice: (itemId: string, city: string) => MarketPrice | undefined;
}

function PriceTable({ items, cities, getPrice }: PriceTableProps) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50/80 dark:bg-white/5">
              <th className="text-left px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 sticky left-0 bg-gray-50/80 dark:bg-gray-900 min-w-[180px]">
                Предмет
              </th>
              {cities.map(city => (
                <th key={city} className="px-3 py-3 font-semibold text-center min-w-[110px]">
                  <div
                    className="inline-flex items-center px-2 py-1 rounded-md text-white text-xs"
                    style={{ backgroundColor: CITY_COLORS[city] + 'CC' }}
                  >
                    {city}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr
                key={item.id}
                className={`border-b border-gray-100 dark:border-white/5 hover:bg-orange-50/30 dark:hover:bg-white/5 transition-colors ${
                  i % 2 === 0 ? '' : 'bg-gray-50/30 dark:bg-white/[0.02]'
                }`}
              >
                <td className="px-4 py-2.5 sticky left-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <ItemIcon itemId={item.id} size={30} className="w-[30px] h-[30px] flex-shrink-0" />
                    <span className="text-xs font-bold px-1.5 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded">
                      T{item.tier}
                    </span>
                    <span className="font-medium text-gray-800 dark:text-gray-200 text-xs truncate max-w-[120px]">
                      {item.name}
                    </span>
                  </div>
                </td>
                {cities.map(city => {
                  const price = getPrice(item.id, city);
                  return (
                    <td key={city} className="px-3 py-2.5 text-center">
                      {price ? (
                        <div>
                          <div className="font-semibold text-gray-800 dark:text-gray-200 text-xs">
                            {formatSilver(price.sell_price_min)}
                          </div>
                          <div className="text-gray-400 dark:text-gray-500 text-[10px]">
                            {getDataAge(price.sell_price_min_date)}
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-300 dark:text-gray-600 text-xs">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PriceGrid({ items, cities, getPrice }: PriceTableProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(item => {
        const itemPrices = cities.map(city => ({
          city,
          price: getPrice(item.id, city),
        })).filter(p => p.price && p.price.sell_price_min > 0);

        if (itemPrices.length === 0) return null;

        const minPrice = Math.min(...itemPrices.map(p => p.price!.sell_price_min));
        const maxPrice = Math.max(...itemPrices.map(p => p.price!.sell_price_min));

        return (
          <div key={item.id} className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <ItemIcon itemId={item.id} size={34} className="w-[34px] h-[34px] flex-shrink-0" />
              <span className="text-xs font-bold px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-md">
                T{item.tier}
              </span>
              <span className="font-semibold text-sm text-gray-800 dark:text-white truncate">
                {item.name}
              </span>
            </div>
            <div className="space-y-1.5">
              {itemPrices.map(({ city, price }) => {
                if (!price) return null;
                const p = price.sell_price_min;
                const range = maxPrice - minPrice;
                const pct = range > 0 ? ((p - minPrice) / range) * 100 : 50;
                const isMin = p === minPrice;
                const isMax = p === maxPrice;
                return (
                  <div key={city} className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: CITY_COLORS[city] }}
                    />
                    <span className="text-xs text-gray-600 dark:text-gray-400 w-24 truncate">{city}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isMin ? 'bg-emerald-500' : isMax ? 'bg-red-400' : 'bg-orange-400'}`}
                        style={{ width: `${Math.max(5, pct)}%` }}
                      />
                    </div>
                    <span className={`text-xs font-semibold min-w-[50px] text-right ${isMin ? 'text-emerald-600 dark:text-emerald-400' : isMax ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'}`}>
                      {formatSilver(p)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-2 pt-2 border-t border-gray-100 dark:border-white/5 flex justify-between text-xs text-gray-400">
              <span>Разброс: <span className="text-orange-500 font-medium">+{formatSilver(maxPrice - minPrice)}</span></span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
