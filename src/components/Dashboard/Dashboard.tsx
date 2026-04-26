import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import StatCard from './StatCard';
import RouteCard from '../Routes/RouteCard';
import { formatSilver } from '../../services/arbitrage';
import { CITY_COLORS } from '../../constants/items';

export default function Dashboard() {
  const { routes, prices, isLoading, lastUpdated } = useStore();

  const topRoutes = routes.slice(0, 6);
  const totalPrices = prices.length;
  const bestProfit = routes[0]?.profit_per_item || 0;
  const avgMargin = routes.length > 0
    ? routes.slice(0, 20).reduce((s, r) => s + r.profit_margin, 0) / Math.min(routes.length, 20)
    : 0;

  // City distribution
  const cityCount = routes.reduce((acc: Record<string, number>, r) => {
    acc[r.from_city] = (acc[r.from_city] || 0) + 1;
    return acc;
  }, {});

  // const topCity = Object.entries(cityCount).sort((a, b) => b[1] - a[1])[0];

  // Category distribution
  const categoryCount = routes.reduce((acc: Record<string, number>, r) => {
    acc[r.item_category] = (acc[r.item_category] || 0) + 1;
    return acc;
  }, {});

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-12 h-12 border-4 border-amber-500/30 border-t-amber-500 rounded-full mx-auto mb-4"
          />
          <p className="text-gray-500 dark:text-gray-400 text-sm">Анализируем рынки...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Лучший маршрут"
          value={formatSilver(bestProfit)}
          subtitle="серебра за предмет"
          icon="💰"
          gradient="from-amber-400 to-orange-500"
          delay={0}
        />
        <StatCard
          title="Маршрутов найдено"
          value={routes.length.toString()}
          subtitle="арбитражных возможностей"
          icon="🗺️"
          gradient="from-blue-400 to-indigo-500"
          delay={0.05}
        />
        <StatCard
          title="Ср. маржа"
          value={`${avgMargin.toFixed(1)}%`}
          subtitle="средний % прибыли"
          icon="📊"
          trend={avgMargin > 15 ? 'up' : 'neutral'}
          trendValue={avgMargin > 15 ? 'Выгодно' : 'Умеренно'}
          gradient="from-emerald-400 to-teal-500"
          delay={0.1}
        />
        <StatCard
          title="Данных с рынка"
          value={totalPrices.toLocaleString('ru-RU')}
          subtitle="актуальных цен"
          icon="📈"
          gradient="from-violet-400 to-purple-500"
          delay={0.15}
        />
      </div>

      {/* Top Routes & City Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Routes */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            🔥 Лучшие маршруты прямо сейчас
          </h3>
          {topRoutes.length === 0 ? (
            <EmptyState />
          ) : (
            topRoutes.map((route, idx) => (
              <RouteCard key={route.id} route={route} rank={idx + 1} compact />
            ))
          )}
        </div>

        {/* Side Panel */}
        <div className="space-y-4">
          {/* City Distribution */}
          <div className="rounded-2xl bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50 p-5">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              📍 Активные города
            </h4>
            {Object.entries(cityCount).length === 0 ? (
              <p className="text-xs text-gray-400">Загружаем данные...</p>
            ) : (
              <div className="space-y-2.5">
                {Object.entries(cityCount)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 6)
                  .map(([city, count]) => {
                    const maxCount = Math.max(...Object.values(cityCount));
                    const pct = (count / maxCount) * 100;
                    const color = CITY_COLORS[city] || '#6B7280';
                    return (
                      <div key={city}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-600 dark:text-gray-300 font-medium">{city}</span>
                          <span className="text-gray-400">{count} марш.</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: color }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Category Distribution */}
          <div className="rounded-2xl bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50 p-5">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              📦 По категориям
            </h4>
            {Object.entries(categoryCount).length === 0 ? (
              <p className="text-xs text-gray-400">Нет данных</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {Object.entries(categoryCount)
                  .sort((a, b) => b[1] - a[1])
                  .map(([cat, count]) => {
                    const EMOJI: Record<string, string> = {
                      resource: '🪨', material: '📦', food: '🍖',
                      potion: '🧪', weapon: '⚔️', armor: '🛡️',
                      mount: '🐎', tool: '⚒️', bag: '🎒',
                    };
                    return (
                      <span key={cat} className="flex items-center gap-1 px-2.5 py-1 
                        bg-gray-100 dark:bg-gray-700 rounded-lg text-xs font-medium 
                        text-gray-700 dark:text-gray-300">
                        {EMOJI[cat] || '📦'} {count}
                      </span>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Market Status */}
          <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-5 text-white">
            <h4 className="text-sm font-semibold mb-1">⚡ Статус рынка</h4>
            <p className="text-2xl font-bold mb-1">
              {routes.length > 50 ? 'Горячий 🔥' : routes.length > 20 ? 'Активный' : 'Спокойный'}
            </p>
            <p className="text-amber-100 text-xs">
              {lastUpdated
                ? `Обновлено ${lastUpdated.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`
                : 'Ожидание данных...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-12 rounded-2xl
        bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50"
    >
      <div className="text-5xl mb-3">📡</div>
      <p className="text-gray-600 dark:text-gray-300 font-medium">Загружаем данные рынка</p>
      <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">
        Нажмите «Обновить» для загрузки цен
      </p>
    </motion.div>
  );
}
