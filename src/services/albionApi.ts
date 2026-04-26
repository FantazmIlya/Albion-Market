import axios from 'axios';
import { MarketPrice } from '../types';
import { getItemBatches, CITIES } from '../data/items';

const BASE_URL = 'https://www.albion-online-data.com/api/v2/stats';

// Cache store
const priceCache: Map<string, { data: MarketPrice[]; timestamp: number }> = new Map();
const CACHE_TTL = 2 * 60 * 1000; // 2 minutes

// Rate limiting
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 180; // ms between requests
const REQUEST_TIMEOUT_MS = 6500;
const CONCURRENT_BATCHES = 4;

async function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function throttledRequest<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  const now = Date.now();
  const timeSinceLast = now - lastRequestTime;
  if (timeSinceLast < MIN_REQUEST_INTERVAL) {
    await sleep(MIN_REQUEST_INTERVAL - timeSinceLast);
  }
  lastRequestTime = Date.now();

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      if (attempt === retries - 1) throw error;
      const backoff = Math.pow(2, attempt) * 500 + Math.random() * 300;
      await sleep(backoff);
    }
  }
  throw new Error('Max retries exceeded');
}

export async function fetchPricesForBatch(
  itemIds: string[],
  locations: string[]
): Promise<MarketPrice[]> {
  const cacheKey = `${itemIds.join(',')}_${locations.join(',')}`;
  const cached = priceCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const locationsParam = locations.map(l => encodeURIComponent(l)).join(',');
  const itemsParam = itemIds.join(',');
  const url = `${BASE_URL}/prices/${itemsParam}.json?locations=${locationsParam}&qualities=1,2,3`;

  const data = await throttledRequest(async () => {
    const response = await axios.get<MarketPrice[]>(url, { timeout: REQUEST_TIMEOUT_MS });
    return response.data;
  }, 2);

  priceCache.set(cacheKey, { data, timestamp: Date.now() });
  return data;
}

export async function fetchAllPrices(
  onProgress?: (pct: number) => void
): Promise<MarketPrice[]> {
  const batches = getItemBatches(15);
  const locations = CITIES.filter(c => c !== 'Black Market') as string[];
  const allPrices: MarketPrice[] = [];
  const indexedBatches = batches.map((batch, index) => ({ batch, index }));
  let completed = 0;

  async function worker() {
    while (indexedBatches.length > 0) {
      const next = indexedBatches.shift();
      if (!next) break;

      try {
        const batchPrices = await fetchPricesForBatch(next.batch, locations);
        allPrices.push(...batchPrices);
      } catch (e) {
        console.warn(`Batch ${next.index} failed:`, e);
      } finally {
        completed += 1;
        if (onProgress) onProgress(Math.round((completed / batches.length) * 100));
      }
    }
  }

  const workerCount = Math.min(CONCURRENT_BATCHES, batches.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  return allPrices;
}

export async function fetchPriceHistory(
  itemId: string,
  location: string,
  timeScale: 1 | 6 | 24 = 6
): Promise<Array<{ item_id: string; location: string; data: Array<{ item_count: number; avg_price: number; timestamp: string }> }>> {
  const url = `${BASE_URL}/history/${itemId}.json?locations=${encodeURIComponent(location)}&time-scale=${timeScale}&qualities=1`;
  const response = await axios.get(url, { timeout: 10000 });
  return response.data;
}

export async function fetchGoldPrices(count = 50): Promise<Array<{ price: number; timestamp: string }>> {
  const url = `${BASE_URL}/gold.json?count=${count}`;
  const response = await axios.get(url, { timeout: 10000 });
  return response.data;
}
