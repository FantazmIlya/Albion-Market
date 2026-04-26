import { useState } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CITIES, CATEGORY_NAMES, CATEGORY_ICONS } from '../data/items';
import { FilterState } from '../types';

export function FilterPanel() {
  const { state, dispatch, filteredRoutes } = useApp();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const filters = state.filters;

  const setFilter = (patch: Partial<FilterState>) => {
    dispatch({ type: 'SET_FILTERS', payload: patch });
  };

  const toggleTier = (tier: number) => {
    const tiers = filters.tier.includes(tier)
      ? filters.tier.filter(t => t !== tier)
      : [...filters.tier, tier];
    setFilter({ tier: tiers });
  };

  const resetFilters = () => {
    setFilter({
      search: '',
      category: 'all',
      minProfit: 0,
      minVolume: 0,
      maxAge: 72,
      tier: [],
      quality: 0,
      fromCity: 'all',
      toCity: 'all',
      sortBy: 'profit',
      sortDir: 'desc',
    });
  };

  const hasActiveFilters =
    filters.search ||
    filters.category !== 'all' ||
    filters.minProfit > 0 ||
    filters.minVolume > 0 ||
    filters.tier.length > 0 ||
    filters.quality > 0 ||
    filters.fromCity !== 'all' ||
    filters.toCity !== 'all';

  return (
    <div className="space-y-3">
      {/* Search + Sort row */}
      <div className="flex gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Поиск предмета или города..."
            value={filters.search}
            onChange={e => setFilter({ search: e.target.value })}
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400/50 transition-all"
          />
          {filters.search && (
            <button
              onClick={() => setFilter({ search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="flex gap-1">
          <select
            value={filters.sortBy}
            onChange={e => setFilter({ sortBy: e.target.value as FilterState['sortBy'] })}
            className="px-3 py-2.5 rounded-xl bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/50 text-gray-700 dark:text-gray-200"
          >
            <option value="profit">По прибыли</option>
            <option value="profit_percent">По %</option>
            <option value="volume">По объёму</option>
          </select>

          <button
            onClick={() => setFilter({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' })}
            className="px-3 py-2.5 rounded-xl bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/10 transition-all"
            title={filters.sortDir === 'asc' ? 'По возрастанию' : 'По убыванию'}
          >
            {filters.sortDir === 'asc' ? '↑' : '↓'}
          </button>
        </div>

        {/* Advanced toggle */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${
            showAdvanced || hasActiveFilters
              ? 'bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/30 text-orange-600 dark:text-orange-400'
              : 'bg-white/70 dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden sm:inline">Фильтры</span>
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-orange-500" />
          )}
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
        </button>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 px-3 py-2.5 rounded-xl bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-gray-500 hover:text-red-500 transition-all"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Сброс</span>
          </button>
        )}
      </div>

      {/* Category row */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {Object.entries(CATEGORY_NAMES).map(([cat, label]) => (
          <button
            key={cat}
            onClick={() => setFilter({ category: cat })}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 ${
              filters.category === cat
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm shadow-amber-500/30'
                : 'bg-white/70 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/10 border border-gray-200 dark:border-white/10'
            }`}
          >
            <span>{CATEGORY_ICONS[cat]}</span>
            {label}
          </button>
        ))}
      </div>

      {/* Advanced filters */}
      {showAdvanced && (
        <div className="card p-4 space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* From city */}
            <div>
              <label className="filter-label">Откуда</label>
              <select
                value={filters.fromCity}
                onChange={e => setFilter({ fromCity: e.target.value })}
                className="filter-select"
              >
                <option value="all">Все города</option>
                {CITIES.filter(c => c !== 'Black Market').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* To city */}
            <div>
              <label className="filter-label">Куда</label>
              <select
                value={filters.toCity}
                onChange={e => setFilter({ toCity: e.target.value })}
                className="filter-select"
              >
                <option value="all">Все города</option>
                {CITIES.filter(c => c !== 'Black Market').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Min profit */}
            <div>
              <label className="filter-label">Мин. прибыль (серебро)</label>
              <input
                type="number"
                value={filters.minProfit || ''}
                onChange={e => setFilter({ minProfit: parseInt(e.target.value) || 0 })}
                placeholder="0"
                className="filter-input"
              />
            </div>

            {/* Min volume */}
            <div>
              <label className="filter-label">Мин. объём (шт.)</label>
              <input
                type="number"
                value={filters.minVolume || ''}
                onChange={e => setFilter({ minVolume: parseInt(e.target.value) || 0 })}
                placeholder="0"
                className="filter-input"
              />
            </div>

            {/* Tax rate */}
            <div>
              <label className="filter-label">Налог (%)</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter({ taxRate: 0.03, isPremium: true })}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all ${
                    filters.taxRate === 0.03
                      ? 'bg-amber-400 border-amber-400 text-white'
                      : 'bg-white/50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  Premium 3%
                </button>
                <button
                  onClick={() => setFilter({ taxRate: 0.065, isPremium: false })}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all ${
                    filters.taxRate === 0.065
                      ? 'bg-orange-500 border-orange-500 text-white'
                      : 'bg-white/50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  Стандарт 6.5%
                </button>
              </div>
            </div>

            {/* Max data age */}
            <div>
              <label className="filter-label">Макс. возраст данных</label>
              <select
                value={filters.maxAge}
                onChange={e => setFilter({ maxAge: parseInt(e.target.value) })}
                className="filter-select"
              >
                <option value={0}>Любой</option>
                <option value={1}>1 час</option>
                <option value={6}>6 часов</option>
                <option value={24}>24 часа</option>
                <option value={72}>3 дня</option>
              </select>
            </div>

            {/* Quality */}
            <div>
              <label className="filter-label">Качество</label>
              <select
                value={filters.quality}
                onChange={e => setFilter({ quality: parseInt(e.target.value) })}
                className="filter-select"
              >
                <option value={0}>Любое</option>
                <option value={1}>Обычное</option>
                <option value={2}>Хорошее</option>
                <option value={3}>Отличное</option>
                <option value={4}>Мастерское</option>
                <option value={5}>Эпическое</option>
              </select>
            </div>
          </div>

          {/* Tier buttons */}
          <div>
            <label className="filter-label mb-2">Тир</label>
            <div className="flex gap-2 flex-wrap">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(t => (
                <button
                  key={t}
                  onClick={() => toggleTier(t)}
                  className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                    filters.tier.includes(t)
                      ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md shadow-amber-500/30'
                      : 'bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/10'
                  }`}
                >
                  T{t}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Найдено{' '}
          <span className="font-semibold text-gray-700 dark:text-gray-200">
            {filteredRoutes.length}
          </span>{' '}
          маршрутов
          {state.routes.length !== filteredRoutes.length && (
            <span> из {state.routes.length}</span>
          )}
        </p>
      </div>
    </div>
  );
}
