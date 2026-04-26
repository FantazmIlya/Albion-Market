import { MarketPrice } from '../types';
import { POPULAR_ITEMS } from '../data/items';

const CITIES = ['Thetford', 'Lymhurst', 'Bridgewatch', 'Martlock', 'Fort Sterling', 'Caerleon', 'Brecilien'];

const BASE_VALUES: Record<number, number> = {
  1: 300,
  2: 800,
  3: 2500,
  4: 8000,
  5: 28000,
  6: 90000,
  7: 250000,
  8: 700000,
};

// City price multipliers (simulate regional price differences)
const CITY_MULTIPLIERS: Record<string, number> = {
  'Thetford':      0.92,
  'Lymhurst':      1.05,
  'Bridgewatch':   0.88,
  'Martlock':      1.12,
  'Fort Sterling': 0.95,
  'Caerleon':      1.08,
  'Brecilien':     1.15,
};

// Category modifiers
const CATEGORY_MODS: Record<string, number> = {
  resources:   1.0,
  weapons:     1.3,
  armor:       1.2,
  food:        0.6,
  potions:     0.8,
  accessories: 1.5,
  tools:       0.9,
  mounts:      2.0,
  bags:        1.4,
};

function makePrice(base: number, seed: number): number {
  // Use deterministic randomness for stability
  const noise = 0.8 + (Math.sin(seed) * 0.5 + 0.5) * 0.4;
  return Math.floor(base * noise);
}

export function generateMockPrices(): MarketPrice[] {
  const prices: MarketPrice[] = [];
  const now = new Date();

  POPULAR_ITEMS.forEach((item, itemIdx) => {
    const base = BASE_VALUES[item.tier] ?? 10000;
    const catMod = CATEGORY_MODS[item.category] ?? 1.0;
    const basePrice = base * catMod;

    CITIES.forEach((city, cityIdx) => {
      const cityMult = CITY_MULTIPLIERS[city] ?? 1.0;
      const seed = (itemIdx * 137 + cityIdx * 31);
      
      const sellMin = makePrice(basePrice * cityMult, seed);
      const sellMax = Math.floor(sellMin * (1.1 + Math.abs(Math.sin(seed + 1)) * 0.3));
      const buyMax = Math.floor(sellMin * (0.78 + Math.abs(Math.sin(seed + 2)) * 0.12));
      const buyMin = Math.floor(buyMax * 0.7);

      // Vary the timestamp to simulate data age
      const ageMinutes = Math.floor(Math.abs(Math.sin(seed + 3)) * 180);
      const timestamp = new Date(now.getTime() - ageMinutes * 60000).toISOString();

      prices.push({
        item_id: item.id,
        city,
        quality: 1,
        sell_price_min: sellMin,
        sell_price_min_date: timestamp,
        sell_price_max: sellMax,
        sell_price_max_date: timestamp,
        buy_price_min: buyMin,
        buy_price_min_date: timestamp,
        buy_price_max: buyMax,
        buy_price_max_date: timestamp,
      });

      // Add quality 2 (Good) for some items
      if (item.tier >= 4 && (itemIdx % 3 === 0)) {
        const q2Mult = 1.15;
        prices.push({
          item_id: item.id,
          city,
          quality: 2,
          sell_price_min: Math.floor(sellMin * q2Mult),
          sell_price_min_date: timestamp,
          sell_price_max: Math.floor(sellMax * q2Mult),
          sell_price_max_date: timestamp,
          buy_price_min: Math.floor(buyMin * q2Mult),
          buy_price_min_date: timestamp,
          buy_price_max: Math.floor(buyMax * q2Mult),
          buy_price_max_date: timestamp,
        });
      }
    });
  });

  return prices;
}

export function generatePriceHistory(itemId: string, city: string): Array<{ timestamp: string; price: number }> {
  const item = POPULAR_ITEMS.find(i => i.id === itemId);
  if (!item) return [];

  const base = BASE_VALUES[item.tier] ?? 10000;
  const catMod = CATEGORY_MODS[item.category] ?? 1.0;
  const cityMult = CITY_MULTIPLIERS[city] ?? 1.0;
  const basePrice = base * catMod * cityMult;

  const history: Array<{ timestamp: string; price: number }> = [];
  const now = Date.now();
  const points = 30;
  
  for (let i = points; i >= 0; i--) {
    const timestamp = new Date(now - i * 24 * 3600 * 1000).toISOString();
    const trend = 1 + (Math.sin(i * 0.3) * 0.15);
    const noise = 0.9 + Math.random() * 0.2;
    history.push({
      timestamp,
      price: Math.floor(basePrice * trend * noise),
    });
  }

  return history;
}

export function generateGoldHistory(): Array<{ timestamp: string; price: number }> {
  const history: Array<{ timestamp: string; price: number }> = [];
  const now = Date.now();
  let price = 3200;

  for (let i = 30; i >= 0; i--) {
    const timestamp = new Date(now - i * 24 * 3600 * 1000).toISOString();
    price += Math.floor((Math.random() - 0.48) * 100);
    price = Math.max(2800, Math.min(4000, price));
    history.push({ timestamp, price });
  }

  return history;
}
