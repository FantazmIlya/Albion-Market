import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RefreshCw, Zap } from 'lucide-react';
import { useStore } from '../../store/useStore';
import RouteCard from '../Routes/RouteCard';
import { formatSilver } from '../../services/arbitrage';
import { cn } from '../../utils/cn';

export default function Top10View() {
  const { routes, isLoading, isRefreshing, refreshData, lastUpdated } = useStore();
  const [countdown, setCountdown] = useState(600); // 10 min

  const top10 = routes.slice(0, 10);

  // Auto-refresh countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          refreshData();
          return 600;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [refreshData]);

  // Reset countdown on manual refresh
  useEffect(() => {
    if (lastUpdated) setCountdown(600);
  }, [lastUpdated]);

  const formatCountdown = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const totalPotential = top10.reduce((s, r) => s + r.profit_per_item, 0);

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-2 p-6 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white"
        >
          <div className="flex items-center gap-3 mb-3">
            <Trophy className="w-8 h-8" />
            <div>
              <h2 className="text-xl font-bold">Топ-10 Маршрутов</h2>
              <p className="text-amber-100 text-sm">Лучшие арбитражные возможности прямо сейчас</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div>
              <p className="text-amber-100 text-xs">Суммарная прибыль</p>
              <p className="text-2xl font-bold">{formatSilver(totalPotential)}</p>
            </div>
            <div>
              <p className="text-amber-100 text-xs">Маршрутов</p>
              <p className="text-2xl font-bold">{top10.length}</p>
            </div>
            <div>
              <p className="text-amber-100 text-xs">Лучшая прибыль</p>
              <p className="text-2xl font-bold">{top10[0] ? formatSilver(top10[0].profit_per_item) : '—'}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl bg-white dark:bg-gray-800/80 
            border border-gray-200/60 dark:border-gray-700/50 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Авто-обновление</p>
            </div>
            <p className="text-3xl font-bold text-amber-500 font-mono">{formatCountdown(countdown)}</p>
            <p className="text-xs text-gray-400 mt-1">до следующего обновления</p>
          </div>
          <button
            onClick={() => { refreshData(); setCountdown(600); }}
            disabled={isRefreshing || isLoading}
            className={cn(
              'mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all',
              isRefreshing || isLoading
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/25'
            )}
          >
            <motion.div
              animate={{ rotate: isRefreshing ? 360 : 0 }}
              transition={{ repeat: isRefreshing ? Infinity : 0, duration: 1, ease: 'linear' }}
            >
              <RefreshCw className="w-4 h-4" />
            </motion.div>
            {isRefreshing ? 'Обновляем...' : 'Обновить сейчас'}
          </button>
        </motion.div>
      </div>

      {/* Top 10 Routes */}
      {top10.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 rounded-2xl
          bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
          <div className="text-5xl mb-4">📡</div>
          <p className="text-gray-600 dark:text-gray-300 font-medium text-lg">Загружаем данные рынка</p>
          <p className="text-gray-400 text-sm mt-2">Нажмите «Обновить» для загрузки цен с аукциона</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {top10.map((route, idx) => (
              <motion.div
                key={route.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{
                  delay: idx * 0.05,
                  type: 'spring',
                  stiffness: 300,
                  damping: 25,
                }}
              >
                <RouteCard route={route} rank={idx + 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Legend */}
      <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <p className="text-sm text-blue-700 dark:text-blue-300 font-medium mb-1">💡 Как использовать</p>
        <p className="text-xs text-blue-600 dark:text-blue-400">
          Купите предмет в городе «Откуда» по указанной цене, затем перевезите в город «Куда» и продайте. 
          Прибыль уже рассчитана с учётом налога рынка. Данные обновляются каждые 10 минут автоматически.
        </p>
      </div>
    </div>
  );
}
