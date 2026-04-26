import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { filterRoutes, formatSilver, getProfitColor } from '../../services/arbitrage';
import RouteCard from './RouteCard';
import { ArbitrageRoute } from '../../types';
import { cn } from '../../utils/cn';
import { CATEGORIES, CITIES } from '../../constants/items';

export default function RoutesTable() {
  const { routes, searchQuery, setSearchQuery, sortField, sortDirection, setSortField, toggleSortDirection, settings, updateSettings } = useStore();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');

  const filtered = filterRoutes(routes, searchQuery, sortField, sortDirection);

  const handleSort = (field: keyof ArbitrageRoute) => {
    if (sortField === field) {
      toggleSortDirection();
    } else {
      setSortField(field);
    }
  };

  const toggleCategory = (catId: string) => {
    const cats = settings.selectedCategories;
    if (cats.includes(catId)) {
      updateSettings({ selectedCategories: cats.filter(c => c !== catId) });
    } else {
      updateSettings({ selectedCategories: [...cats, catId] });
    }
  };

  const toggleCity = (city: string) => {
    const cities = settings.selectedCities;
    if (cities.includes(city)) {
      if (cities.length > 2) {
        updateSettings({ selectedCities: cities.filter(c => c !== city) });
      }
    } else {
      updateSettings({ selectedCities: [...cities, city] });
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Controls */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex-1 min-w-64 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Поиск предмета, города..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-9 py-2.5 rounded-xl text-sm
              bg-white dark:bg-gray-800 
              border border-gray-200 dark:border-gray-700
              text-gray-900 dark:text-white placeholder-gray-400
              focus:outline-none focus:border-amber-400 dark:focus:border-amber-500
              transition-colors duration-200"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all',
            showFilters
              ? 'bg-amber-500 text-white border-amber-500'
              : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700'
          )}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Фильтры
          {settings.selectedCategories.length > 0 && (
            <span className="w-4 h-4 rounded-full bg-white text-amber-600 text-[10px] font-bold flex items-center justify-center">
              {settings.selectedCategories.length}
            </span>
          )}
        </button>

        {/* View Toggle */}
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
          <button
            onClick={() => setViewMode('card')}
            className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              viewMode === 'card' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500'
            )}
          >
            🃏 Карточки
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              viewMode === 'table' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500'
            )}
          >
            📋 Таблица
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-5 rounded-2xl bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50 space-y-4">
              {/* Categories */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Категории {settings.selectedCategories.length > 0 && `(${settings.selectedCategories.length} выбр.)`}
                </p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => toggleCategory(cat.id)}
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all',
                        settings.selectedCategories.includes(cat.id)
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-amber-300'
                      )}
                    >
                      {cat.emoji} {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cities */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Города
                </p>
                <div className="flex flex-wrap gap-2">
                  {CITIES.filter(c => c !== 'Black Market').map(city => (
                    <button
                      key={city}
                      onClick={() => toggleCity(city)}
                      className={cn(
                        'px-3 py-1.5 rounded-xl text-xs font-medium border transition-all',
                        settings.selectedCities.includes(city)
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600'
                      )}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Min Profit */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Минимальная прибыль: {formatSilver(settings.minProfit)} серебра
                </p>
                <input
                  type="range"
                  min={0}
                  max={500000}
                  step={5000}
                  value={settings.minProfit}
                  onChange={e => updateSettings({ minProfit: Number(e.target.value) })}
                  className="w-full accent-amber-500"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>0</span>
                  <span>100K</span>
                  <span>500K</span>
                </div>
              </div>

              {/* Tier Range */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Мин. тир</p>
                  <select
                    value={settings.minTier}
                    onChange={e => updateSettings({ minTier: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-gray-50 dark:bg-gray-700 
                      border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                  >
                    {[2,3,4,5,6,7,8].map(t => <option key={t} value={t}>T{t}</option>)}
                  </select>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Макс. тир</p>
                  <select
                    value={settings.maxTier}
                    onChange={e => updateSettings({ maxTier: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-gray-50 dark:bg-gray-700 
                      border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                  >
                    {[3,4,5,6,7,8].map(t => <option key={t} value={t}>T{t}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {filtered.length === 0 ? 'Маршруты не найдены' : `${filtered.length} маршрутов`}
        </p>
        <div className="flex gap-2">
          <SortButton label="Прибыль" field="profit_per_item" current={sortField} onSort={handleSort} />
          <SortButton label="Маржа %" field="profit_margin" current={sortField} onSort={handleSort} />
          <SortButton label="Свежесть" field="data_age_minutes" current={sortField} onSort={handleSort} />
        </div>
      </div>

      {/* Routes List */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 rounded-2xl
          bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-gray-600 dark:text-gray-300 font-medium">Маршруты не найдены</p>
          <p className="text-gray-400 text-sm mt-1">Попробуйте изменить фильтры</p>
        </div>
      ) : viewMode === 'card' ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <AnimatePresence>
            {filtered.slice(0, 50).map((route, idx) => (
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03, duration: 0.3 }}
              >
                <RouteCard route={route} rank={idx + 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <TableView routes={filtered} />
      )}
    </div>
  );
}

function SortButton({ label, field, current, onSort }: {
  label: string;
  field: keyof ArbitrageRoute;
  current: keyof ArbitrageRoute;
  onSort: (f: keyof ArbitrageRoute) => void;
}) {
  const isActive = current === field;
  return (
    <button
      onClick={() => onSort(field)}
      className={cn(
        'flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all',
        isActive
          ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-700'
          : 'bg-white dark:bg-gray-800 text-gray-500 border-gray-200 dark:border-gray-700 hover:border-amber-300'
      )}
    >
      {label}
      <ArrowUpDown className={cn('w-3 h-3', isActive ? 'text-amber-500' : 'text-gray-400')} />
    </button>
  );
}

function TableView({ routes }: { routes: ArbitrageRoute[] }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200/60 dark:border-gray-700/50">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200/60 dark:border-gray-700/50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">#</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Предмет</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Откуда</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Куда</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Купить</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Продать</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Прибыль</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Маржа</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
            {routes.slice(0, 100).map((route, idx) => {
              const profitColor = getProfitColor(route.profit_per_item, route.profit_margin);
              return (
                <motion.tr
                  key={route.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.02 }}
                  className="bg-white dark:bg-gray-800/60 hover:bg-amber-50/50 dark:hover:bg-amber-900/10 transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-gray-400">{idx + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <img
                        src={`https://render.albiononline.com/v1/item/${route.item_id}.png?size=40`}
                        alt=""
                        className="w-7 h-7 rounded-lg"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{route.item_name}</p>
                        <p className="text-xs text-gray-400">T{route.tier}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">{route.from_city}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">{route.to_city}</td>
                  <td className="px-4 py-3 text-right text-sm text-gray-600 dark:text-gray-300">{formatSilver(route.buy_price)}</td>
                  <td className="px-4 py-3 text-right text-sm text-gray-600 dark:text-gray-300">{formatSilver(route.sell_price)}</td>
                  <td className={cn('px-4 py-3 text-right text-sm font-bold', profitColor)}>
                    +{formatSilver(route.profit_per_item)}
                  </td>
                  <td className={cn('px-4 py-3 text-right text-sm font-medium', profitColor)}>
                    {route.profit_margin.toFixed(1)}%
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
