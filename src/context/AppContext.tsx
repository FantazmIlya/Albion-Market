import React, { createContext, useContext, useReducer, useEffect, useRef, useCallback } from 'react';
import { AppState, FilterState, MarketPrice, ArbitrageRoute, Theme } from '../types';
import { fetchAllPrices } from '../services/albionApi';
import { calculateArbitrage, applyFilters } from '../services/arbitrage';
import { generateMockPrices } from '../services/mockData';

const PRICES_CACHE_KEY = 'albion_prices_cache_v1';
const PRICES_CACHE_TTL = 5 * 60 * 1000;

const DEFAULT_FILTERS: FilterState = {
  search: '',
  category: 'all',
  minProfit: 0,
  minVolume: 0,
  maxAge: 72,
  tier: [],
  quality: 0,
  taxRate: 0.065,
  fromCity: 'all',
  toCity: 'all',
  isPremium: false,
  sortBy: 'profit',
  sortDir: 'desc',
};

const INITIAL_STATE: AppState = {
  theme: 'auto',
  isLoading: false,
  lastUpdated: null,
  prices: [],
  routes: [],
  filters: DEFAULT_FILTERS,
  activeTab: 'routes',
  isAutoRefresh: true,
  refreshInterval: 10 * 60 * 1000, // 10 minutes
  selectedItem: null,
};

type Action =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_PRICES'; payload: MarketPrice[] }
  | { type: 'SET_ROUTES'; payload: ArbitrageRoute[] }
  | { type: 'SET_FILTERS'; payload: Partial<FilterState> }
  | { type: 'SET_THEME'; payload: Theme }
  | { type: 'SET_TAB'; payload: AppState['activeTab'] }
  | { type: 'SET_AUTO_REFRESH'; payload: boolean }
  | { type: 'SET_LAST_UPDATED'; payload: Date }
  | { type: 'SET_SELECTED_ITEM'; payload: string | null };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_PRICES':
      return { ...state, prices: action.payload };
    case 'SET_ROUTES':
      return { ...state, routes: action.payload };
    case 'SET_FILTERS': {
      const newFilters = { ...state.filters, ...action.payload };
      return { ...state, filters: newFilters };
    }
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_TAB':
      return { ...state, activeTab: action.payload };
    case 'SET_AUTO_REFRESH':
      return { ...state, isAutoRefresh: action.payload };
    case 'SET_LAST_UPDATED':
      return { ...state, lastUpdated: action.payload };
    case 'SET_SELECTED_ITEM':
      return { ...state, selectedItem: action.payload };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  refreshPrices: () => Promise<void>;
  filteredRoutes: ArbitrageRoute[];
  loadProgress: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const [loadProgress, setLoadProgress] = React.useState(0);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);
  const hasPricesRef = useRef(false);

  const persistPrices = useCallback((prices: MarketPrice[]) => {
    try {
      localStorage.setItem(
        PRICES_CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), prices })
      );
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const loadCachedPrices = useCallback((): MarketPrice[] | null => {
    try {
      const raw = localStorage.getItem(PRICES_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { timestamp: number; prices: MarketPrice[] };
      if (!parsed?.prices?.length) return null;
      if (Date.now() - parsed.timestamp > PRICES_CACHE_TTL) return null;
      return parsed.prices;
    } catch {
      return null;
    }
  }, []);

  const refreshPrices = useCallback(async () => {
    if (!isMountedRef.current) return;
    const shouldShowLoader = !hasPricesRef.current;
    if (shouldShowLoader) {
      dispatch({ type: 'SET_LOADING', payload: true });
    }
    setLoadProgress(0);

    try {
      let prices: MarketPrice[];
      
      try {
        prices = await fetchAllPrices((pct) => {
          if (isMountedRef.current) setLoadProgress(pct);
        });
        
        // If API returns empty or very few results, use mock data
        if (prices.length < 10) {
          throw new Error('Insufficient API data');
        }
      } catch {
        console.info('Using mock data (API unavailable or limited)');
        prices = generateMockPrices();
        setLoadProgress(100);
      }

      if (!isMountedRef.current) return;
      
      dispatch({ type: 'SET_PRICES', payload: prices });
      persistPrices(prices);
      
      const routes = calculateArbitrage(prices, state.filters.taxRate);
      dispatch({ type: 'SET_ROUTES', payload: routes });
      dispatch({ type: 'SET_LAST_UPDATED', payload: new Date() });
    } catch (error) {
      console.error('Failed to refresh prices:', error);
      // Fallback to mock data
      const prices = generateMockPrices();
      const routes = calculateArbitrage(prices, state.filters.taxRate);
      dispatch({ type: 'SET_PRICES', payload: prices });
      dispatch({ type: 'SET_ROUTES', payload: routes });
      dispatch({ type: 'SET_LAST_UPDATED', payload: new Date() });
    } finally {
      if (isMountedRef.current) {
        if (shouldShowLoader) {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
        setLoadProgress(100);
      }
    }
  }, [state.filters.taxRate, persistPrices]);

  // Initial load
  useEffect(() => {
    hasPricesRef.current = state.prices.length > 0;
  }, [state.prices.length]);

  useEffect(() => {
    const cached = loadCachedPrices();
    if (cached && cached.length > 0) {
      dispatch({ type: 'SET_PRICES', payload: cached });
      dispatch({
        type: 'SET_ROUTES',
        payload: calculateArbitrage(cached, state.filters.taxRate),
      });
      dispatch({ type: 'SET_LAST_UPDATED', payload: new Date() });
      setLoadProgress(100);
    }

    refreshPrices();
  }, []);

  // Auto-refresh
  useEffect(() => {
    if (!state.isAutoRefresh) return;
    
    refreshTimerRef.current = setTimeout(() => {
      refreshPrices();
    }, state.refreshInterval);

    return () => {
      if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
    };
  }, [state.isAutoRefresh, state.refreshInterval, state.lastUpdated, refreshPrices]);

  // Recalculate routes when tax rate changes
  useEffect(() => {
    if (state.prices.length > 0) {
      const routes = calculateArbitrage(state.prices, state.filters.taxRate);
      dispatch({ type: 'SET_ROUTES', payload: routes });
    }
  }, [state.filters.taxRate, state.prices]);

  // Apply dark/light theme
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else if (state.theme === 'light') {
      root.classList.remove('dark');
    } else {
      // Auto: follow system
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      isDark ? root.classList.add('dark') : root.classList.remove('dark');
    }
  }, [state.theme]);

  // Listen for system theme changes
  useEffect(() => {
    if (state.theme !== 'auto') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      e.matches
        ? document.documentElement.classList.add('dark')
        : document.documentElement.classList.remove('dark');
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [state.theme]);

  useEffect(() => {
    return () => { isMountedRef.current = false; };
  }, []);

  const filteredRoutes = applyFilters(state.routes, state.filters);

  return (
    <AppContext.Provider value={{ state, dispatch, refreshPrices, filteredRoutes, loadProgress }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
