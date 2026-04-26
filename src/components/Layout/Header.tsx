import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Wifi, WifiOff, Clock, AlertCircle } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../utils/cn';
import { formatDistanceToNow } from 'date-fns';
import { ru } from 'date-fns/locale';

const TAB_LABELS: Record<string, string> = {
  dashboard: 'Дашборд',
  routes: 'Арбитражные маршруты',
  prices: 'Цены на рынках',
  top10: 'Топ-10 маршрутов',
  history: 'История цен',
  settings: 'Настройки',
};

export default function Header() {
  const { activeTab, lastUpdated, isLoading, isRefreshing, error, refreshData, routes } = useStore();

  const getLastUpdatedText = () => {
    if (!lastUpdated) return 'Никогда';
    return formatDistanceToNow(lastUpdated, { addSuffix: true, locale: ru });
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4
      bg-white/70 dark:bg-gray-900/70 backdrop-blur-2xl
      border-b border-gray-200/50 dark:border-gray-700/50">
      
      {/* Page Title */}
      <div>
        <AnimatePresence mode="wait">
          <motion.h2
            key={activeTab}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="text-xl font-semibold text-gray-900 dark:text-white"
          >
            {TAB_LABELS[activeTab]}
          </motion.h2>
        </AnimatePresence>
        {activeTab === 'routes' && routes.length > 0 && (
          <p className="text-xs text-gray-400 mt-0.5">
            Найдено {routes.length} маршрутов
          </p>
        )}
      </div>

      {/* Status Row */}
      <div className="flex items-center gap-3">
        {/* Error indicator */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
              bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
          >
            <AlertCircle className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs text-red-600 dark:text-red-400 max-w-48 truncate">
              {error}
            </span>
          </motion.div>
        )}

        {/* Last Updated */}
        <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
          {!error && lastUpdated ? (
            <Wifi className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <WifiOff className="w-3.5 h-3.5 text-gray-400" />
          )}
          <Clock className="w-3 h-3" />
          <span>{getLastUpdatedText()}</span>
        </div>

        {/* Refresh Button */}
        <motion.button
          onClick={refreshData}
          disabled={isLoading || isRefreshing}
          whileTap={{ scale: 0.95 }}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium',
            'transition-all duration-200 border',
            isLoading || isRefreshing
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 border-gray-200 dark:border-gray-700 cursor-not-allowed'
              : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500 shadow-lg shadow-amber-500/25 cursor-pointer'
          )}
        >
          <motion.div
            animate={{ rotate: isLoading || isRefreshing ? 360 : 0 }}
            transition={{ repeat: isLoading || isRefreshing ? Infinity : 0, duration: 1, ease: 'linear' }}
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </motion.div>
          <span className="hidden sm:inline">
            {isLoading ? 'Загрузка...' : isRefreshing ? 'Обновление...' : 'Обновить'}
          </span>
        </motion.button>
      </div>
    </header>
  );
}
