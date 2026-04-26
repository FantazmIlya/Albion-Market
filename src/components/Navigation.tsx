import React from 'react';
import { TrendingUp, BarChart2, Clock, Map, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppState } from '../types';

interface Tab {
  id: AppState['activeTab'];
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const TABS: Tab[] = [
  { id: 'routes', label: 'Маршруты', icon: TrendingUp },
  { id: 'prices', label: 'Цены', icon: BarChart2 },
  { id: 'history', label: 'История', icon: Clock },
  { id: 'map', label: 'Карта', icon: Map },
  { id: 'premium', label: 'Premium', icon: Crown },
];

export function Navigation() {
  const { state, dispatch } = useApp();

  return (
    <>
      {/* Desktop tabs */}
      <nav className="hidden sm:block border-b border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="flex gap-1">
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = state.activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => dispatch({ type: 'SET_TAB', payload: tab.id })}
                  className={`relative flex items-center gap-2 px-4 py-3.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'text-orange-500 dark:text-amber-400'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.badge && (
                    <span className="ml-0.5 px-1.5 py-0.5 bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 text-xs rounded-full font-semibold">
                      {tab.badge}
                    </span>
                  )}
                  {tab.id === 'premium' && (
                    <span className="text-amber-500">✦</span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile bottom nav */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-white/10 dark:border-white/5 pb-safe">
        <div className="flex">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = state.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => dispatch({ type: 'SET_TAB', payload: tab.id })}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all ${
                  isActive
                    ? 'text-orange-500 dark:text-amber-400'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="truncate">{tab.label}</span>
                {isActive && (
                  <span className="absolute top-0 w-8 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
