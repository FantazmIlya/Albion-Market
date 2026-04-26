import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  ArrowLeftRight,
  LineChart,
  Trophy,
  History,
  Settings,
  Swords,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { TabId, Theme } from '../../types';
import { cn } from '../../utils/cn';

const NAV_ITEMS: { id: TabId; label: string; icon: React.ElementType; badge?: string }[] = [
  { id: 'dashboard', label: 'Дашборд', icon: LayoutDashboard },
  { id: 'routes', label: 'Маршруты', icon: ArrowLeftRight },
  { id: 'prices', label: 'Цены', icon: LineChart },
  { id: 'top10', label: 'Топ-10', icon: Trophy, badge: 'HOT' },
  { id: 'history', label: 'История', icon: History },
  { id: 'settings', label: 'Настройки', icon: Settings },
];

const THEME_OPTIONS: { value: Theme; icon: React.ElementType; label: string }[] = [
  { value: 'light', icon: Sun, label: 'Светлая' },
  { value: 'dark', icon: Moon, label: 'Тёмная' },
  { value: 'auto', icon: Monitor, label: 'Авто' },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, theme, setTheme } = useStore();

  return (
    <div className="fixed left-0 top-0 h-full w-64 z-40 flex flex-col
      bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl
      border-r border-gray-200/50 dark:border-gray-700/50
      shadow-xl shadow-black/5">
      
      {/* Logo */}
      <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 
            flex items-center justify-center shadow-lg shadow-orange-500/30">
            <Swords className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 dark:text-white text-sm leading-tight">
              AlbionTrade
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Арбитраж</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute left-4 right-4 h-10 rounded-xl bg-amber-500/10"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon className={cn('w-4 h-4 relative z-10', isActive ? 'text-amber-500' : '')} />
              <span className="relative z-10 flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="relative z-10 px-1.5 py-0.5 rounded-md text-[10px] font-bold
                  bg-red-500 text-white">
                  {item.badge}
                </span>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Theme Switcher */}
      <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50">
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-2 px-1">Тема</p>
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
          {THEME_OPTIONS.map(({ value, icon: Icon, label }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              title={label}
              className={cn(
                'flex-1 flex items-center justify-center py-1.5 rounded-lg transition-all duration-200',
                theme === value
                  ? 'bg-white dark:bg-gray-700 shadow-sm text-amber-500'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>
      </div>

      {/* Version */}
      <div className="px-6 pb-4 text-xs text-gray-400 dark:text-gray-600">
        v1.0.0 • Albion Online Data Project
      </div>
    </div>
  );
}
