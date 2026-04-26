import { useState, useMemo } from 'react';
import { TrendingUp, Zap, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FilterPanel } from './FilterPanel';
import { RouteCard, RouteCardSkeleton } from './RouteCard';
import { RouteDetailModal } from './RouteDetailModal';
import { ArbitrageRoute } from '../types';
import { formatSilver } from '../services/arbitrage';

const PAGE_SIZE = 20;

export function RoutesTab() {
  const { state, filteredRoutes, loadProgress } = useApp();
  const [page, setPage] = useState(1);
  const [selectedRoute, setSelectedRoute] = useState<ArbitrageRoute | null>(null);

  const paginatedRoutes = useMemo(
    () => filteredRoutes.slice(0, page * PAGE_SIZE),
    [filteredRoutes, page]
  );

  const hasMore = paginatedRoutes.length < filteredRoutes.length;

  const top3 = filteredRoutes.slice(0, 3);
  const totalPotential = top3.reduce((sum, r) => sum + r.profit_after_tax, 0);

  return (
    <div className="space-y-6">
      {/* Stats banner */}
      {!state.isLoading && filteredRoutes.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="card p-4 bg-gradient-to-br from-emerald-50 to-emerald-50/30 dark:from-emerald-900/20 dark:to-transparent border border-emerald-200/60 dark:border-emerald-700/30">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Лучшая прибыль</span>
            </div>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
              +{formatSilver(filteredRoutes[0]?.profit_after_tax ?? 0)}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {filteredRoutes[0]?.item_name}
            </div>
          </div>

          <div className="card p-4 bg-gradient-to-br from-blue-50 to-blue-50/30 dark:from-blue-900/20 dark:to-transparent border border-blue-200/60 dark:border-blue-700/30">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Топ-3 маршруты</span>
            </div>
            <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
              +{formatSilver(totalPotential)}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              потенциальная прибыль
            </div>
          </div>

          <div className="card p-4 bg-gradient-to-br from-purple-50 to-purple-50/30 dark:from-purple-900/20 dark:to-transparent border border-purple-200/60 dark:border-purple-700/30">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-purple-500 text-sm">📊</span>
              <span className="text-xs font-medium text-purple-600 dark:text-purple-400">Лучший % прибыли</span>
            </div>
            <div className="text-2xl font-black text-purple-600 dark:text-purple-400">
              +{filteredRoutes.slice().sort((a, b) => b.profit_percent - a.profit_percent)[0]?.profit_percent ?? 0}%
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              ROI на вложение
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <FilterPanel />

      {/* Loading */}
      {state.isLoading && (
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex-1 bg-gray-200 dark:bg-white/10 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-amber-400 to-orange-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <span className="flex-shrink-0">{loadProgress}%</span>
          </div>
          {[...Array(6)].map((_, i) => <RouteCardSkeleton key={i} />)}
        </div>
      )}

      {/* Empty state */}
      {!state.isLoading && filteredRoutes.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Маршруты не найдены
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
            Попробуйте изменить фильтры или подождите обновления данных
          </p>
        </div>
      )}

      {/* Routes grid */}
      {!state.isLoading && filteredRoutes.length > 0 && (
        <div className="space-y-3">
          {paginatedRoutes.map((route, idx) => (
            <RouteCard
              key={route.id}
              route={route}
              rank={idx + 1}
              onClick={() => setSelectedRoute(route)}
            />
          ))}

          {hasMore && (
            <button
              onClick={() => setPage(p => p + 1)}
              className="w-full py-3 rounded-2xl border-2 border-dashed border-gray-200 dark:border-white/10 text-sm text-gray-500 dark:text-gray-400 hover:border-orange-300 dark:hover:border-orange-500/50 hover:text-orange-500 dark:hover:text-orange-400 transition-all"
            >
              Показать ещё ({filteredRoutes.length - paginatedRoutes.length} маршрутов)
            </button>
          )}
        </div>
      )}

      {/* Route detail modal */}
      {selectedRoute && (
        <RouteDetailModal
          route={selectedRoute}
          onClose={() => setSelectedRoute(null)}
        />
      )}
    </div>
  );
}
