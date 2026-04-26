import { ArrowRight, Package, Clock } from 'lucide-react';
import { ArbitrageRoute } from '../types';
import { formatSilver, getDataAge } from '../services/arbitrage';
import { CITY_COLORS } from '../data/items';
import { ItemIcon } from './ItemIcon';

interface RouteCardProps {
  route: ArbitrageRoute;
  rank?: number;
  onClick?: () => void;
}

function TierBadge({ tier }: { tier: number }) {
  const colors: Record<number, string> = {
    1: 'bg-gray-200 text-gray-600',
    2: 'bg-green-100 text-green-700',
    3: 'bg-blue-100 text-blue-700',
    4: 'bg-yellow-100 text-yellow-700',
    5: 'bg-orange-100 text-orange-700',
    6: 'bg-red-100 text-red-700',
    7: 'bg-purple-100 text-purple-700',
    8: 'bg-pink-100 text-pink-700',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${colors[tier] ?? colors[4]}`}>
      T{tier}
    </span>
  );
}

function CityTag({ city }: { city: string }) {
  const color = CITY_COLORS[city] ?? '#6B7280';
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold text-white shadow-sm"
      style={{ backgroundColor: color + 'CC', backdropFilter: 'blur(4px)' }}
    >
      {city}
    </span>
  );
}

export function RouteCard({ route, rank, onClick }: RouteCardProps) {
  const profitColor =
    route.profit_percent > 30
      ? 'text-emerald-500 dark:text-emerald-400'
      : route.profit_percent > 15
      ? 'text-yellow-500 dark:text-yellow-400'
      : 'text-orange-500 dark:text-orange-400';

  const profitBg =
    route.profit_percent > 30
      ? 'from-emerald-50 to-emerald-50/50 dark:from-emerald-900/20 dark:to-transparent border-emerald-200/60 dark:border-emerald-700/30'
      : route.profit_percent > 15
      ? 'from-yellow-50 to-yellow-50/50 dark:from-yellow-900/20 dark:to-transparent border-yellow-200/60 dark:border-yellow-700/30'
      : 'from-orange-50 to-orange-50/50 dark:from-orange-900/20 dark:to-transparent border-orange-200/60 dark:border-orange-700/30';

  return (
    <div
      onClick={onClick}
      className={`card p-4 cursor-pointer hover:scale-[1.01] hover:shadow-lg transition-all group bg-gradient-to-br border ${profitBg}`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Left: Item info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            {rank !== undefined && (
              <span className="text-xs font-black text-gray-300 dark:text-gray-600 w-5">
                #{rank}
              </span>
            )}
            <TierBadge tier={route.tier} />
            <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-0.5 rounded-md capitalize">
              {route.quality_name}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <ItemIcon itemId={route.item_id} quality={route.quality} size={34} className="w-[34px] h-[34px]" />
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm truncate group-hover:text-orange-500 dark:group-hover:text-amber-400 transition-colors">
              {route.item_name}
            </h3>
          </div>

          {/* Route arrow */}
          <div className="flex items-center gap-2 flex-wrap">
            <CityTag city={route.buy_city} />
            <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <CityTag city={route.sell_city} />
          </div>
        </div>

        {/* Right: Profit */}
        <div className="flex-shrink-0 text-right">
          <div className={`text-xl font-black ${profitColor}`}>
            +{formatSilver(route.profit_after_tax)}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">серебро</div>
          <div className={`text-sm font-bold ${profitColor} mt-0.5`}>
            +{route.profit_percent}%
          </div>
        </div>
      </div>

      {/* Bottom stats */}
      <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <span className="text-blue-400">▼</span>
            <span className="font-medium text-gray-700 dark:text-gray-300">
              {formatSilver(route.buy_price)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-green-400">▲</span>
            <span className="font-medium text-gray-700 dark:text-gray-300">
              {formatSilver(route.sell_price)}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1">
            <span className="text-red-400">⚖</span>
            <span>налог: {formatSilver(route.tax_amount)}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Package className="w-3 h-3" />
            <span>{Math.min(route.volume_buy, route.volume_sell)} шт.</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{getDataAge(route.updated_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RouteCardSkeleton() {
  return (
    <div className="card p-4 animate-pulse">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2">
          <div className="flex gap-2">
            <div className="w-8 h-5 bg-gray-200 dark:bg-white/10 rounded" />
            <div className="w-16 h-5 bg-gray-200 dark:bg-white/10 rounded" />
          </div>
          <div className="w-3/4 h-4 bg-gray-200 dark:bg-white/10 rounded" />
          <div className="flex items-center gap-2">
            <div className="w-20 h-6 bg-gray-200 dark:bg-white/10 rounded-lg" />
            <div className="w-4 h-4 bg-gray-100 dark:bg-white/5 rounded" />
            <div className="w-20 h-6 bg-gray-200 dark:bg-white/10 rounded-lg" />
          </div>
        </div>
        <div className="space-y-1 text-right">
          <div className="w-20 h-7 bg-gray-200 dark:bg-white/10 rounded ml-auto" />
          <div className="w-12 h-4 bg-gray-100 dark:bg-white/5 rounded ml-auto" />
        </div>
      </div>
    </div>
  );
}
