import { create } from 'zustand';
import { AppState, UserSettings, ArbitrageRoute, TabId, Theme } from '../types';
import { fetchPricesChunked } from '../services/albionApi';
import { calculateArbitrageRoutes } from '../services/arbitrage';
import { TRADEABLE_ITEMS, CITIES } from '../constants/items';

const defaultSettings: UserSettings = {
  taxRate: 0.03,
  isPremium: true,
  minProfit: 5000,
  minVolume: 1,
  maxDataAge: 1440, // 24 hours
  selectedCategories: [],
  selectedCities: CITIES.filter(c => c !== 'Black Market') as string[],
  minTier: 3,
  maxTier: 8,
};

interface StoreActions {
  setTheme: (theme: Theme) => void;
  setActiveTab: (tab: TabId) => void;
  setSearchQuery: (query: string) => void;
  setSelectedRoute: (route: ArbitrageRoute | null) => void;
  setSortField: (field: keyof ArbitrageRoute) => void;
  toggleSortDirection: () => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  fetchData: () => Promise<void>;
  refreshData: () => Promise<void>;
}

type Store = AppState & StoreActions;

export const useStore = create<Store>((set, get) => ({
  theme: 'auto',
  activeTab: 'dashboard',
  routes: [],
  prices: [],
  goldPrice: 0,
  lastUpdated: null,
  isLoading: false,
  isRefreshing: false,
  error: null,
  settings: defaultSettings,
  selectedRoute: null,
  searchQuery: '',
  sortField: 'profit_per_item',
  sortDirection: 'desc',

  setTheme: (theme) => set({ theme }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedRoute: (route) => set({ selectedRoute: route }),
  setSortField: (field) => set({ sortField: field }),
  toggleSortDirection: () => set(state => ({
    sortDirection: state.sortDirection === 'asc' ? 'desc' : 'asc'
  })),
  updateSettings: (newSettings) => {
    set(state => ({
      settings: { ...state.settings, ...newSettings }
    }));
    // Recalculate routes with new settings
    const { prices, settings } = get();
    const mergedSettings = { ...settings, ...newSettings };
    const routes = calculateArbitrageRoutes(prices, mergedSettings);
    set({ routes });
  },

  fetchData: async () => {
    const { isLoading } = get();
    if (isLoading) return;

    set({ isLoading: true, error: null });
    
    try {
      const { settings } = get();
      const cities = settings.selectedCities;
      
      // Fetch prices in chunks to avoid URL length limits
      const prices = await fetchPricesChunked(TRADEABLE_ITEMS, cities, 35);
      
      if (prices.length === 0) {
        set({ 
          isLoading: false, 
          error: 'Не удалось получить данные. Попробуйте позже.',
          lastUpdated: new Date()
        });
        return;
      }

      const routes = calculateArbitrageRoutes(prices, settings);
      
      set({
        prices,
        routes,
        lastUpdated: new Date(),
        isLoading: false,
        error: null,
      });
    } catch (error) {
      console.error('Fetch error:', error);
      set({
        isLoading: false,
        error: 'Ошибка загрузки данных с API Albion Online.',
        lastUpdated: new Date(),
      });
    }
  },

  refreshData: async () => {
    const { isRefreshing } = get();
    if (isRefreshing) return;

    set({ isRefreshing: true, error: null });
    
    try {
      const { settings } = get();
      const prices = await fetchPricesChunked(TRADEABLE_ITEMS, settings.selectedCities, 35);
      
      if (prices.length > 0) {
        const routes = calculateArbitrageRoutes(prices, settings);
        set({ prices, routes, lastUpdated: new Date(), isRefreshing: false });
      } else {
        set({ isRefreshing: false, error: 'Нет свежих данных от API.' });
      }
    } catch (error) {
      set({ isRefreshing: false, error: 'Ошибка обновления данных.' });
    }
  },
}));
