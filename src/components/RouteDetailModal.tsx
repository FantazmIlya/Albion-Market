import { useEffect } from 'react';
import { X, ArrowRight, TrendingUp, MapPin, Package, Clock, AlertTriangle } from 'lucide-react';
import { ArbitrageRoute } from '../types';
import { formatSilver, getDataAge } from '../services/arbitrage';
import { CITY_COLORS } from '../data/items';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { generatePriceHistory } from '../services/mockData';
import { ItemIcon } from './ItemIcon';

interface Props {
  route: ArbitrageRoute;
  onClose: () => void;
}

export function RouteDetailModal({ route, onClose }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const buyHistory = generatePriceHistory(route.item_id, route.buy_city);
  const sellHistory = generatePriceHistory(route.item_id, route.sell_city);

  const chartData = buyHistory.map((b, i) => ({
    date: new Date(b.timestamp).toLocaleDateString('ru-RU', { month: 'short', day: 'numeric' }),
    buy: b.price,
    sell: sellHistory[i]?.price ?? b.price,
    profit: Math.max(0, (sellHistory[i]?.price ?? b.price) * (1 - 0.065) - b.price),
  }));

  const buyColor = CITY_COLORS[route.buy_city] ?? '#6B7280';
  const sellColor = CITY_COLORS[route.sell_city] ?? '#6B7280';

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full sm:max-w-2xl bg-white dark:bg-gray-900 sm:rounded-3xl shadow-2xl shadow-black/30 overflow-hidden max-h-[95vh] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 text-xs font-bold rounded-md">
                T{route.tier}
              </span>
              <span className="px-2 py-0.5 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 text-xs rounded-md">
                {route.quality_name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ItemIcon itemId={route.item_id} quality={route.quality} size={44} className="w-11 h-11" />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {route.item_name}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="icon-btn ml-4"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          {/* Route arrow */}
          <div className="flex items-center justify-center gap-4">
            <div className="flex-1 p-3 rounded-2xl text-center text-white font-semibold" style={{ backgroundColor: buyColor + 'CC' }}>
              <MapPin className="w-4 h-4 mx-auto mb-1 opacity-80" />
              {route.buy_city}
              <div className="text-xs opacity-80 mt-0.5">Купить</div>
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400 flex-shrink-0" />
            <div className="flex-1 p-3 rounded-2xl text-center text-white font-semibold" style={{ backgroundColor: sellColor + 'CC' }}>
              <MapPin className="w-4 h-4 mx-auto mb-1 opacity-80" />
              {route.sell_city}
              <div className="text-xs opacity-80 mt-0.5">Продать</div>
            </div>
          </div>

          {/* Price breakdown */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/60 dark:border-blue-700/30">
              <div className="text-xs text-blue-600 dark:text-blue-400 mb-1 font-medium">Цена покупки</div>
              <div className="text-2xl font-black text-blue-700 dark:text-blue-300">
                {formatSilver(route.buy_price)}
              </div>
              <div className="text-xs text-blue-500 mt-0.5">мин. продажа в {route.buy_city}</div>
            </div>
            <div className="p-4 rounded-2xl bg-green-50 dark:bg-green-900/20 border border-green-200/60 dark:border-green-700/30">
              <div className="text-xs text-green-600 dark:text-green-400 mb-1 font-medium">Цена продажи</div>
              <div className="text-2xl font-black text-green-700 dark:text-green-300">
                {formatSilver(route.sell_price)}
              </div>
              <div className="text-xs text-green-500 mt-0.5">макс. покупка в {route.sell_city}</div>
            </div>
          </div>

          {/* Profit calculation */}
          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Расчёт прибыли
            </h3>
            <div className="space-y-2 text-sm">
              {[
                { label: 'Цена продажи', value: `+${formatSilver(route.sell_price)}`, color: 'text-green-600 dark:text-green-400' },
                { label: `Налог (${(route.sell_price > 0 ? (route.tax_amount / route.sell_price * 100) : 0).toFixed(1)}%)`, value: `-${formatSilver(route.tax_amount)}`, color: 'text-red-500' },
                { label: 'Цена покупки', value: `-${formatSilver(route.buy_price)}`, color: 'text-red-500' },
              ].map(row => (
                <div key={row.label} className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">{row.label}</span>
                  <span className={`font-semibold ${row.color}`}>{row.value}</span>
                </div>
              ))}
              <div className="border-t border-gray-200 dark:border-white/10 pt-2 flex justify-between items-center">
                <span className="font-bold text-gray-800 dark:text-white">Чистая прибыль</span>
                <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                  +{formatSilver(route.profit_after_tax)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 dark:text-gray-400">ROI</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">+{route.profit_percent}%</span>
              </div>
            </div>
          </div>

          {/* Price chart */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              📈 История цен (30 дней)
            </h3>
            <div className="h-40 rounded-2xl overflow-hidden bg-gray-50 dark:bg-white/5 p-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                    tickLine={false}
                    axisLine={false}
                    interval={6}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v: number) => {
                      if (v >= 1000000) return `${(v/1000000).toFixed(1)}M`;
                      if (v >= 1000) return `${(v/1000).toFixed(0)}K`;
                      return String(v);
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(17, 24, 39, 0.8)',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#F9FAFB',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="buy"
                    stroke={buyColor}
                    strokeWidth={2}
                    dot={false}
                    name={`Покупка (${route.buy_city})`}
                  />
                  <Line
                    type="monotone"
                    dataKey="sell"
                    stroke={sellColor}
                    strokeWidth={2}
                    dot={false}
                    name={`Продажа (${route.sell_city})`}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <span className="w-3 h-0.5 rounded-full inline-block" style={{ backgroundColor: buyColor }} />
                {route.buy_city}
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-0.5 rounded-full inline-block" style={{ backgroundColor: sellColor }} />
                {route.sell_city}
              </div>
            </div>
          </div>

          {/* Volume & timestamp */}
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1.5">
              <Package className="w-4 h-4" />
              <span>Объём: ~{Math.min(route.volume_buy, route.volume_sell)} шт.</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>Данные: {getDataAge(route.updated_at)}</span>
            </div>
          </div>

          {/* Warning */}
          <div className="flex gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/30 text-xs text-amber-700 dark:text-amber-400">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              Данные могут быть устаревшими. Всегда проверяйте актуальные цены в игре перед крупными сделками. Цены могут меняться из-за активности других игроков.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
