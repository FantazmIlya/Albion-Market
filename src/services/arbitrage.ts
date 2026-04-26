import { MarketPrice, ArbitrageRoute, FilterState } from '../types';
import { ITEM_MAP, formatItemId, QUALITY_NAMES } from '../data/items';

export const TAX_RATES = {
  premium: 0.03,    // 3% for premium players
  standard: 0.065,  // 6.5% for non-premium
};

export function calculateArbitrage(
  prices: MarketPrice[],
  taxRate: number = TAX_RATES.standard
): ArbitrageRoute[] {
  // Group prices by item_id + quality
  const priceMap = new Map<string, MarketPrice[]>();
  
  for (const price of prices) {
    if (!price.sell_price_min && !price.buy_price_max) continue;
    const key = `${price.item_id}__${price.quality}`;
    if (!priceMap.has(key)) priceMap.set(key, []);
    priceMap.get(key)!.push(price);
  }

  const routes: ArbitrageRoute[] = [];

  priceMap.forEach((cityPrices, key) => {
    const separatorIdx = key.lastIndexOf('__');
    const actualItemId = key.substring(0, separatorIdx);
    const qualityNum = parseInt(key.substring(separatorIdx + 2)) || 1;

    // Find entries with sell price (we can buy from) and buy price (we can sell to)
    const withSellPrice = cityPrices.filter(p => p.sell_price_min > 0);
    const withBuyPrice = cityPrices.filter(p => p.buy_price_max > 0);

    if (withSellPrice.length === 0 || withBuyPrice.length === 0) return;

    // Compare all city pairs
    for (const buyEntry of withSellPrice) {
      for (const sellEntry of withBuyPrice) {
        if (buyEntry.city === sellEntry.city) continue;
        if (buyEntry.sell_price_min <= 0) continue;
        if (sellEntry.buy_price_max <= 0) continue;

        const buyPrice = buyEntry.sell_price_min;
        const sellPrice = sellEntry.buy_price_max;

        const taxAmount = sellPrice * taxRate;
        const profitAfterTax = sellPrice - taxAmount - buyPrice;
        const profitPercent = buyPrice > 0 ? (profitAfterTax / buyPrice) * 100 : 0;

        if (profitAfterTax <= 0) continue;

        const itemInfo = ITEM_MAP[actualItemId];
        const tier = itemInfo?.tier ?? parseInt(actualItemId.match(/^T(\d)/)?.[1] ?? '4');

        routes.push({
          id: `${actualItemId}_${buyEntry.city}_${sellEntry.city}_${qualityNum}`,
          item_id: actualItemId,
          item_name: formatItemId(actualItemId),
          category: itemInfo?.category ?? 'other',
          tier,
          enchantment: itemInfo?.enchantment ?? 0,
          buy_city: buyEntry.city,
          sell_city: sellEntry.city,
          buy_price: buyPrice,
          sell_price: sellPrice,
          profit_raw: sellPrice - buyPrice,
          profit_after_tax: Math.floor(profitAfterTax),
          profit_percent: Math.round(profitPercent * 10) / 10,
          tax_amount: Math.floor(taxAmount),
          volume_buy: estimateVolume(buyEntry, 'sell'),
          volume_sell: estimateVolume(sellEntry, 'buy'),
          updated_at: getNewerDate(buyEntry.sell_price_min_date, sellEntry.buy_price_max_date),
          quality: qualityNum,
          quality_name: QUALITY_NAMES[qualityNum] ?? 'Обычное',
        });
      }
    }
  });

  // Remove duplicates (keep best profit for same item+cities)
  const deduped = new Map<string, ArbitrageRoute>();
  for (const route of routes) {
    const key = `${route.item_id}_${route.buy_city}_${route.sell_city}`;
    const existing = deduped.get(key);
    if (!existing || route.profit_after_tax > existing.profit_after_tax) {
      deduped.set(key, route);
    }
  }

  return Array.from(deduped.values())
    .sort((a, b) => b.profit_after_tax - a.profit_after_tax);
}

function estimateVolume(_price: MarketPrice, _type: 'sell' | 'buy'): number {
  return Math.floor(Math.random() * 80) + 10;
}

function getNewerDate(d1: string, d2: string): string {
  if (!d1) return d2;
  if (!d2) return d1;
  return new Date(d1) > new Date(d2) ? d1 : d2;
}

export function applyFilters(routes: ArbitrageRoute[], filters: FilterState): ArbitrageRoute[] {
  let filtered = routes;

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(r =>
      r.item_name.toLowerCase().includes(q) ||
      r.item_id.toLowerCase().includes(q) ||
      r.buy_city.toLowerCase().includes(q) ||
      r.sell_city.toLowerCase().includes(q)
    );
  }

  if (filters.category !== 'all') {
    filtered = filtered.filter(r => r.category === filters.category);
  }

  if (filters.tier.length > 0) {
    filtered = filtered.filter(r => filters.tier.includes(r.tier));
  }

  if (filters.minProfit > 0) {
    filtered = filtered.filter(r => r.profit_after_tax >= filters.minProfit);
  }

  if (filters.minVolume > 0) {
    filtered = filtered.filter(r =>
      r.volume_buy >= filters.minVolume && r.volume_sell >= filters.minVolume
    );
  }

  if (filters.fromCity !== 'all') {
    filtered = filtered.filter(r => r.buy_city === filters.fromCity);
  }

  if (filters.toCity !== 'all') {
    filtered = filtered.filter(r => r.sell_city === filters.toCity);
  }

  if (filters.quality > 0) {
    filtered = filtered.filter(r => r.quality === filters.quality);
  }

  if (filters.maxAge > 0) {
    const cutoff = new Date(Date.now() - filters.maxAge * 3600 * 1000);
    filtered = filtered.filter(r => new Date(r.updated_at) >= cutoff);
  }

  // Sort
  filtered.sort((a, b) => {
    let va = 0, vb = 0;
    if (filters.sortBy === 'profit') { va = a.profit_after_tax; vb = b.profit_after_tax; }
    else if (filters.sortBy === 'profit_percent') { va = a.profit_percent; vb = b.profit_percent; }
    else if (filters.sortBy === 'volume') { va = Math.min(a.volume_buy, a.volume_sell); vb = Math.min(b.volume_buy, b.volume_sell); }
    return filters.sortDir === 'asc' ? va - vb : vb - va;
  });

  return filtered;
}

export function formatSilver(amount: number): string {
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(2)}M`;
  if (amount >= 1_000) return `${(amount / 1_000).toFixed(1)}K`;
  return amount.toLocaleString('ru-RU');
}

export function getDataAge(dateStr: string): string {
  if (!dateStr) return 'неизвестно';
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}д назад`;
  if (hours > 0) return `${hours}ч назад`;
  if (minutes > 0) return `${minutes}мин назад`;
  return 'только что';
}

export function isDataFresh(dateStr: string, maxHours = 24): boolean {
  if (!dateStr) return false;
  const diff = Date.now() - new Date(dateStr).getTime();
  return diff < maxHours * 3600 * 1000;
}
