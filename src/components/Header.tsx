import React from 'react';
import { RefreshCw, Moon, Sun, Monitor, Bell, Wifi, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Theme } from '../types';
import { getDataAge } from '../services/arbitrage';

export function Header() {
  const { state, dispatch, refreshPrices } = useApp();
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshPrices();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const cycleTheme = () => {
    const themes: Theme[] = ['auto', 'light', 'dark'];
    const idx = themes.indexOf(state.theme);
    dispatch({ type: 'SET_THEME', payload: themes[(idx + 1) % themes.length] });
  };

  const ThemeIcon = state.theme === 'dark' ? Moon : state.theme === 'light' ? Sun : Monitor;
  const isOnline = navigator.onLine;

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass-panel border-b border-white/10 dark:border-white/5">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <span className="text-lg font-black text-white leading-none">A</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold text-gray-900 dark:text-white leading-tight">
                Albion Market
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">
                Арбитражный анализатор
              </p>
            </div>
          </div>

          {/* Center - Status */}
          <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/5">
            {isOnline ? (
              <Wifi className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <WifiOff className="w-3.5 h-3.5 text-red-500" />
            )}
            <span className="text-xs text-gray-600 dark:text-gray-300">
              {state.isLoading ? (
                'Загрузка данных...'
              ) : state.lastUpdated ? (
                `Обновлено: ${getDataAge(state.lastUpdated.toISOString())}`
              ) : (
                'Ожидание данных'
              )}
            </span>
            {state.routes.length > 0 && !state.isLoading && (
              <span className="ml-1 px-2 py-0.5 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs rounded-full font-medium">
                {state.routes.length} маршрутов
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Auto-refresh toggle */}
            <button
              onClick={() => dispatch({ type: 'SET_AUTO_REFRESH', payload: !state.isAutoRefresh })}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                state.isAutoRefresh
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400'
              }`}
              title={state.isAutoRefresh ? 'Авто-обновление включено' : 'Авто-обновление выключено'}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Авто</span>
            </button>

            {/* Refresh */}
            <button
              onClick={handleRefresh}
              disabled={state.isLoading}
              className="icon-btn"
              title="Обновить данные"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing || state.isLoading ? 'animate-spin' : ''}`} />
            </button>

            {/* Theme */}
            <button onClick={cycleTheme} className="icon-btn" title="Сменить тему">
              <ThemeIcon className="w-4 h-4" />
            </button>

            {/* Premium CTA */}
            <button
              onClick={() => dispatch({ type: 'SET_TAB', payload: 'premium' })}
              className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-semibold shadow-md shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              ✦ Premium
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
