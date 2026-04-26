import { motion } from 'framer-motion';
import { ArrowRight, Clock, TrendingUp } from 'lucide-react';
import { ArbitrageRoute } from '../../types';
import { formatSilver, getProfitColor, getDataFreshness } from '../../services/arbitrage';
import { CITY_COLORS, CITY_EMOJI } from '../../constants/items';
import { getItemIconUrl } from '../../services/albionApi';
import { cn } from '../../utils/cn';

interface RouteCardProps {
  route: ArbitrageRoute;
  rank?: number;
  compact?: boolean;
  onClick?: () => void;
}

const CATEGORY_EMOJI: Record<string, string> = {
  resource: '🪨', material: '📦', food: '🍖',
  potion: '🧪', weapon: '⚔️', armor: '🛡️',
  mount: '🐎', tool: '⚒️', bag: '🎒', other: '📋',
};

const QUALITY_LABELS: Record<number, string> = {
  1: 'Обычн.',
  2: 'Хорошее',
  3: 'Отличное',
  4: 'Превосх.',
  5: 'Шедевр',
};

export default function RouteCard({ route, rank, compact = false, onClick }: RouteCardProps) {
  const freshness = getDataFreshness(route.data_age_minutes);
  const profitColor = getProfitColor(route.profit_per_item, route.profit_margin);
  const fromColor = CITY_COLORS[route.from_city] || '#6B7280';
  const toColor = CITY_COLORS[route.to_city] || '#6B7280';

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: 4 }}
        transition={{ duration: 0.2 }}
        onClick={onClick}
        className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer
          bg-white dark:bg-gray-800/80
          border border-gray-200/60 dark:border-gray-700/50
          hover:border-amber-300 dark:hover:border-amber-700
          hover:shadow-md transition-all duration-200"
      >
        {/* Rank */}
        {rank && (
          <span className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700 
            flex items-center justify-center text-xs font-bold text-gray-500 dark:text-gray-400 flex-shrink-0">
            {rank}
          </span>
        )}

        {/* Item Icon */}
        <div className="relative w-10 h-10 flex-shrink-0">
          <img
            src={getItemIconUrl(route.item_id, 50)}
            alt={route.item_name}
            className="w-10 h-10 rounded-xl object-cover bg-gray-100 dark:bg-gray-700"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <span className="absolute -bottom-1 -right-1 text-sm">
            {CATEGORY_EMOJI[route.item_category] || '📋'}
          </span>
        </div>

        {/* Item Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
            {route.item_name}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <span style={{ color: fromColor }} className="font-medium">{route.from_city}</span>
            <ArrowRight className="w-3 h-3" />
            <span style={{ color: toColor }} className="font-medium">{route.to_city}</span>
          </div>
        </div>

        {/* Profit */}
        <div className="text-right flex-shrink-0">
          <p className={cn('text-base font-bold', profitColor)}>
            +{formatSilver(route.profit_per_item)}
          </p>
          <p className="text-xs text-gray-400">
            {route.profit_margin.toFixed(1)}%
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className="p-5 rounded-2xl cursor-pointer
        bg-white dark:bg-gray-800/80
        border border-gray-200/60 dark:border-gray-700/50
        hover:border-amber-300 dark:hover:border-amber-600
        hover:shadow-lg transition-all duration-200 group"
    >
      {/* Top Row */}
      <div className="flex items-start gap-4 mb-4">
        {/* Rank Badge */}
        {rank && (
          <div className={cn(
            'w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0',
            rank === 1 ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' :
            rank === 2 ? 'bg-gray-300 dark:bg-gray-500 text-gray-800 dark:text-white' :
            rank === 3 ? 'bg-orange-400 text-white' :
            'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
          )}>
            {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank}
          </div>
        )}

        {/* Item */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="relative w-12 h-12 flex-shrink-0">
            <img
              src={getItemIconUrl(route.item_id, 60)}
              alt={route.item_name}
              className="w-12 h-12 rounded-2xl object-cover bg-gray-100 dark:bg-gray-700 
                border border-gray-200/60 dark:border-gray-600/50"
              onError={(e) => {
                const el = e.target as HTMLImageElement;
                el.style.display = 'none';
                el.parentElement!.innerHTML = `<div class="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-2xl">${CATEGORY_EMOJI[route.item_category] || '📋'}</div>`;
              }}
            />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              {route.item_name}
            </h3>
            <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
              <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-md">
                T{route.tier}{route.enchantment > 0 ? `.${route.enchantment}` : ''}
              </span>
              <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-md">
                {QUALITY_LABELS[route.quality] || 'Обычн.'}
              </span>
              <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-md">
                {CATEGORY_EMOJI[route.item_category]} {route.item_category}
              </span>
            </div>
          </div>
        </div>

        {/* Profit Badge */}
        <div className="text-right flex-shrink-0">
          <p className={cn('text-xl font-bold', profitColor)}>
            +{formatSilver(route.profit_per_item)}
          </p>
          <p className="text-xs text-gray-400">серебра</p>
        </div>
      </div>

      {/* Route Path */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 flex-1 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
          <span className="text-lg">{CITY_EMOJI[route.from_city]}</span>
          <div>
            <p className="text-xs text-gray-400">Купить в</p>
            <p className="text-sm font-semibold" style={{ color: fromColor }}>{route.from_city}</p>
          </div>
        </div>
        
        <div className="flex flex-col items-center">
          <ArrowRight className="w-5 h-5 text-amber-500" />
          <p className="text-[10px] text-gray-400 mt-0.5 whitespace-nowrap">
            {route.profit_margin.toFixed(1)}% маржа
          </p>
        </div>
        
        <div className="flex items-center gap-2 flex-1 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
          <span className="text-lg">{CITY_EMOJI[route.to_city]}</span>
          <div>
            <p className="text-xs text-gray-400">Продать в</p>
            <p className="text-sm font-semibold" style={{ color: toColor }}>{route.to_city}</p>
          </div>
        </div>
      </div>

      {/* Price Details */}
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-2.5 rounded-xl bg-gray-50 dark:bg-gray-700/50">
          <p className="text-[10px] text-gray-400 mb-0.5">Цена покупки</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">{formatSilver(route.buy_price)}</p>
        </div>
        <div className="text-center p-2.5 rounded-xl bg-gray-50 dark:bg-gray-700/50">
          <p className="text-[10px] text-gray-400 mb-0.5">Цена продажи</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">{formatSilver(route.sell_price)}</p>
        </div>
        <div className="text-center p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mb-0.5">Прибыль</p>
          <p className={cn('text-sm font-bold', profitColor)}>+{formatSilver(route.profit_after_tax)}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700/50">
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Clock className="w-3 h-3" />
          <span className={freshness.color}>{freshness.label}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <TrendingUp className="w-3 h-3 text-emerald-500" />
          <span>После налога: <span className={cn('font-medium', profitColor)}>{formatSilver(route.profit_after_tax)}</span></span>
        </div>
      </div>
    </motion.div>
  );
}
