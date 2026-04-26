export interface MarketPrice {
  item_id: string;
  city: string;
  quality: number;
  sell_price_min: number;
  sell_price_min_date: string;
  sell_price_max: number;
  sell_price_max_date: string;
  buy_price_min: number;
  buy_price_min_date: string;
  buy_price_max: number;
  buy_price_max_date: string;
}

export interface ArbitrageRoute {
  id: string;
  item_id: string;
  item_name: string;
  category: string;
  tier: number;
  enchantment: number;
  buy_city: string;
  sell_city: string;
  buy_price: number;
  sell_price: number;
  profit_raw: number;
  profit_after_tax: number;
  profit_percent: number;
  tax_amount: number;
  volume_buy: number;
  volume_sell: number;
  updated_at: string;
  quality: number;
  quality_name: string;
}

export interface ItemInfo {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  tier: number;
  enchantment: number;
}

export interface FilterState {
  search: string;
  category: string;
  minProfit: number;
  minVolume: number;
  maxAge: number; // in hours
  tier: number[];
  quality: number;
  taxRate: number; // 0-1
  fromCity: string;
  toCity: string;
  isPremium: boolean;
  sortBy: 'profit' | 'profit_percent' | 'volume';
  sortDir: 'asc' | 'desc';
}

export interface PriceHistoryEntry {
  timestamp: string;
  price: number;
  city: string;
}

export interface GoldPrice {
  timestamp: string;
  price: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  period: 'month' | 'year' | 'lifetime';
  features: string[];
  popular?: boolean;
}

export type City = 
  | 'Thetford'
  | 'Lymhurst'
  | 'Bridgewatch'
  | 'Martlock'
  | 'Fort Sterling'
  | 'Caerleon'
  | 'Brecilien'
  | 'Black Market';

export type Category = 
  | 'all'
  | 'resources'
  | 'weapons'
  | 'armor'
  | 'food'
  | 'potions'
  | 'accessories'
  | 'tools'
  | 'mounts'
  | 'bags';

export type Theme = 'light' | 'dark' | 'auto';

export interface AppState {
  theme: Theme;
  isLoading: boolean;
  lastUpdated: Date | null;
  prices: MarketPrice[];
  routes: ArbitrageRoute[];
  filters: FilterState;
  activeTab: 'routes' | 'prices' | 'history' | 'map' | 'premium';
  isAutoRefresh: boolean;
  refreshInterval: number;
  selectedItem: string | null;
}
