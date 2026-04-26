import { ItemInfo } from '../types';

export const CITIES = [
  'Thetford',
  'Lymhurst', 
  'Bridgewatch',
  'Martlock',
  'Fort Sterling',
  'Caerleon',
  'Brecilien',
  'Black Market',
] as const;

export const CITY_COLORS: Record<string, string> = {
  'Thetford': '#7C3AED',
  'Lymhurst': '#16A34A',
  'Bridgewatch': '#EA580C',
  'Martlock': '#2563EB',
  'Fort Sterling': '#6B7280',
  'Caerleon': '#DC2626',
  'Brecilien': '#0891B2',
  'Black Market': '#1F2937',
};

export const CITY_COORDS: Record<string, { x: number; y: number }> = {
  'Thetford':     { x: 15, y: 72 },
  'Lymhurst':     { x: 28, y: 42 },
  'Bridgewatch':  { x: 72, y: 68 },
  'Martlock':     { x: 22, y: 28 },
  'Fort Sterling':{ x: 58, y: 18 },
  'Caerleon':     { x: 50, y: 50 },
  'Brecilien':    { x: 78, y: 38 },
};

export const QUALITY_NAMES: Record<number, string> = {
  0: 'Любое',
  1: 'Обычное',
  2: 'Хорошее',
  3: 'Отличное',
  4: 'Мастерское',
  5: 'Эпическое',
};

export const CATEGORY_NAMES: Record<string, string> = {
  all: 'Все категории',
  resources: 'Ресурсы',
  weapons: 'Оружие',
  armor: 'Броня',
  food: 'Еда',
  potions: 'Зелья',
  accessories: 'Аксессуары',
  tools: 'Инструменты',
  mounts: 'Маунты',
  bags: 'Сумки',
};

export const CATEGORY_ICONS: Record<string, string> = {
  all: '🗂',
  resources: '⛏',
  weapons: '⚔️',
  armor: '🛡',
  food: '🍖',
  potions: '⚗️',
  accessories: '💍',
  tools: '🔨',
  mounts: '🐎',
  bags: '🎒',
};

// Popular items for trading — expanded list
export const POPULAR_ITEMS: ItemInfo[] = [
  // Resources - Ore
  { id: 'T4_ORE', name: 'Железная руда (T4)', category: 'resources', subcategory: 'ore', tier: 4, enchantment: 0 },
  { id: 'T5_ORE', name: 'Стальная руда (T5)', category: 'resources', subcategory: 'ore', tier: 5, enchantment: 0 },
  { id: 'T6_ORE', name: 'Титановая руда (T6)', category: 'resources', subcategory: 'ore', tier: 6, enchantment: 0 },
  { id: 'T7_ORE', name: 'Рунная руда (T7)', category: 'resources', subcategory: 'ore', tier: 7, enchantment: 0 },
  { id: 'T8_ORE', name: 'Авалонская руда (T8)', category: 'resources', subcategory: 'ore', tier: 8, enchantment: 0 },
  // Resources - Wood
  { id: 'T4_WOOD', name: 'Дуб (T4)', category: 'resources', subcategory: 'wood', tier: 4, enchantment: 0 },
  { id: 'T5_WOOD', name: 'Ясень (T5)', category: 'resources', subcategory: 'wood', tier: 5, enchantment: 0 },
  { id: 'T6_WOOD', name: 'Кедр (T6)', category: 'resources', subcategory: 'wood', tier: 6, enchantment: 0 },
  { id: 'T7_WOOD', name: 'Секвойя (T7)', category: 'resources', subcategory: 'wood', tier: 7, enchantment: 0 },
  { id: 'T8_WOOD', name: 'Авалонское дерево (T8)', category: 'resources', subcategory: 'wood', tier: 8, enchantment: 0 },
  // Resources - Fiber
  { id: 'T4_FIBER', name: 'Хлопок (T4)', category: 'resources', subcategory: 'fiber', tier: 4, enchantment: 0 },
  { id: 'T5_FIBER', name: 'Эспарто (T5)', category: 'resources', subcategory: 'fiber', tier: 5, enchantment: 0 },
  { id: 'T6_FIBER', name: 'Шалфей (T6)', category: 'resources', subcategory: 'fiber', tier: 6, enchantment: 0 },
  { id: 'T7_FIBER', name: 'Ламинария (T7)', category: 'resources', subcategory: 'fiber', tier: 7, enchantment: 0 },
  { id: 'T8_FIBER', name: 'Авалонский шёлк (T8)', category: 'resources', subcategory: 'fiber', tier: 8, enchantment: 0 },
  // Resources - Hide
  { id: 'T4_HIDE', name: 'Кожа (T4)', category: 'resources', subcategory: 'hide', tier: 4, enchantment: 0 },
  { id: 'T5_HIDE', name: 'Толстая кожа (T5)', category: 'resources', subcategory: 'hide', tier: 5, enchantment: 0 },
  { id: 'T6_HIDE', name: 'Прочная кожа (T6)', category: 'resources', subcategory: 'hide', tier: 6, enchantment: 0 },
  { id: 'T7_HIDE', name: 'Шкура зверя (T7)', category: 'resources', subcategory: 'hide', tier: 7, enchantment: 0 },
  { id: 'T8_HIDE', name: 'Авалонская шкура (T8)', category: 'resources', subcategory: 'hide', tier: 8, enchantment: 0 },
  // Resources - Stone
  { id: 'T4_ROCK', name: 'Сандстоун (T4)', category: 'resources', subcategory: 'stone', tier: 4, enchantment: 0 },
  { id: 'T5_ROCK', name: 'Травертин (T5)', category: 'resources', subcategory: 'stone', tier: 5, enchantment: 0 },
  { id: 'T6_ROCK', name: 'Базальт (T6)', category: 'resources', subcategory: 'stone', tier: 6, enchantment: 0 },
  { id: 'T7_ROCK', name: 'Гранит (T7)', category: 'resources', subcategory: 'stone', tier: 7, enchantment: 0 },
  { id: 'T8_ROCK', name: 'Авалонский камень (T8)', category: 'resources', subcategory: 'stone', tier: 8, enchantment: 0 },
  // Weapons
  { id: 'T4_MAIN_SWORD', name: 'Мастерской меч (T4)', category: 'weapons', subcategory: 'sword', tier: 4, enchantment: 0 },
  { id: 'T5_MAIN_SWORD', name: 'Экспертный меч (T5)', category: 'weapons', subcategory: 'sword', tier: 5, enchantment: 0 },
  { id: 'T6_MAIN_SWORD', name: 'Превосходный меч (T6)', category: 'weapons', subcategory: 'sword', tier: 6, enchantment: 0 },
  { id: 'T7_MAIN_SWORD', name: 'Старший меч (T7)', category: 'weapons', subcategory: 'sword', tier: 7, enchantment: 0 },
  { id: 'T8_MAIN_SWORD', name: 'Мастерской клинок (T8)', category: 'weapons', subcategory: 'sword', tier: 8, enchantment: 0 },
  { id: 'T4_2H_AXE', name: '2H Топор (T4)', category: 'weapons', subcategory: 'axe', tier: 4, enchantment: 0 },
  { id: 'T5_2H_AXE', name: '2H Топор (T5)', category: 'weapons', subcategory: 'axe', tier: 5, enchantment: 0 },
  { id: 'T6_2H_AXE', name: '2H Топор (T6)', category: 'weapons', subcategory: 'axe', tier: 6, enchantment: 0 },
  { id: 'T4_MAIN_SPEAR', name: 'Копьё (T4)', category: 'weapons', subcategory: 'spear', tier: 4, enchantment: 0 },
  { id: 'T5_MAIN_SPEAR', name: 'Копьё (T5)', category: 'weapons', subcategory: 'spear', tier: 5, enchantment: 0 },
  { id: 'T6_MAIN_SPEAR', name: 'Копьё (T6)', category: 'weapons', subcategory: 'spear', tier: 6, enchantment: 0 },
  { id: 'T4_BOW', name: 'Лук (T4)', category: 'weapons', subcategory: 'bow', tier: 4, enchantment: 0 },
  { id: 'T5_BOW', name: 'Лук (T5)', category: 'weapons', subcategory: 'bow', tier: 5, enchantment: 0 },
  { id: 'T6_BOW', name: 'Лук (T6)', category: 'weapons', subcategory: 'bow', tier: 6, enchantment: 0 },
  { id: 'T7_BOW', name: 'Лук (T7)', category: 'weapons', subcategory: 'bow', tier: 7, enchantment: 0 },
  // Armor
  { id: 'T4_ARMOR_PLATE_SET1', name: 'Латный нагрудник (T4)', category: 'armor', subcategory: 'plate', tier: 4, enchantment: 0 },
  { id: 'T5_ARMOR_PLATE_SET1', name: 'Латный нагрудник (T5)', category: 'armor', subcategory: 'plate', tier: 5, enchantment: 0 },
  { id: 'T6_ARMOR_PLATE_SET1', name: 'Латный нагрудник (T6)', category: 'armor', subcategory: 'plate', tier: 6, enchantment: 0 },
  { id: 'T7_ARMOR_PLATE_SET1', name: 'Латный нагрудник (T7)', category: 'armor', subcategory: 'plate', tier: 7, enchantment: 0 },
  { id: 'T4_ARMOR_LEATHER_SET1', name: 'Кожаная броня (T4)', category: 'armor', subcategory: 'leather', tier: 4, enchantment: 0 },
  { id: 'T5_ARMOR_LEATHER_SET1', name: 'Кожаная броня (T5)', category: 'armor', subcategory: 'leather', tier: 5, enchantment: 0 },
  { id: 'T6_ARMOR_LEATHER_SET1', name: 'Кожаная броня (T6)', category: 'armor', subcategory: 'leather', tier: 6, enchantment: 0 },
  { id: 'T4_ARMOR_CLOTH_SET1', name: 'Тканевая мантия (T4)', category: 'armor', subcategory: 'cloth', tier: 4, enchantment: 0 },
  { id: 'T5_ARMOR_CLOTH_SET1', name: 'Тканевая мантия (T5)', category: 'armor', subcategory: 'cloth', tier: 5, enchantment: 0 },
  { id: 'T6_ARMOR_CLOTH_SET1', name: 'Тканевая мантия (T6)', category: 'armor', subcategory: 'cloth', tier: 6, enchantment: 0 },
  // Food
  { id: 'T4_BREAD', name: 'Хлеб (T4)', category: 'food', subcategory: 'bread', tier: 4, enchantment: 0 },
  { id: 'T5_BREAD', name: 'Хлеб (T5)', category: 'food', subcategory: 'bread', tier: 5, enchantment: 0 },
  { id: 'T4_MEAT', name: 'Жаркое (T4)', category: 'food', subcategory: 'meat', tier: 4, enchantment: 0 },
  { id: 'T5_MEAT', name: 'Жаркое (T5)', category: 'food', subcategory: 'meat', tier: 5, enchantment: 0 },
  { id: 'T6_MEAT', name: 'Жаркое (T6)', category: 'food', subcategory: 'meat', tier: 6, enchantment: 0 },
  { id: 'T4_SALAD', name: 'Салат (T4)', category: 'food', subcategory: 'salad', tier: 4, enchantment: 0 },
  { id: 'T5_SALAD', name: 'Салат (T5)', category: 'food', subcategory: 'salad', tier: 5, enchantment: 0 },
  { id: 'T5_FISH_PIE', name: 'Рыбный пирог (T5)', category: 'food', subcategory: 'pie', tier: 5, enchantment: 0 },
  { id: 'T6_FISH_PIE', name: 'Рыбный пирог (T6)', category: 'food', subcategory: 'pie', tier: 6, enchantment: 0 },
  // Potions
  { id: 'T4_POTION_HEAL', name: 'Зелье лечения (T4)', category: 'potions', subcategory: 'heal', tier: 4, enchantment: 0 },
  { id: 'T5_POTION_HEAL', name: 'Зелье лечения (T5)', category: 'potions', subcategory: 'heal', tier: 5, enchantment: 0 },
  { id: 'T6_POTION_HEAL', name: 'Зелье лечения (T6)', category: 'potions', subcategory: 'heal', tier: 6, enchantment: 0 },
  { id: 'T7_POTION_HEAL', name: 'Зелье лечения (T7)', category: 'potions', subcategory: 'heal', tier: 7, enchantment: 0 },
  { id: 'T4_POTION_MOB_SLOWDOWN', name: 'Зелье замедления (T4)', category: 'potions', subcategory: 'slowdown', tier: 4, enchantment: 0 },
  { id: 'T5_POTION_MOB_SLOWDOWN', name: 'Зелье замедления (T5)', category: 'potions', subcategory: 'slowdown', tier: 5, enchantment: 0 },
  // Bags
  { id: 'T4_BAG', name: 'Сумка (T4)', category: 'bags', subcategory: 'bag', tier: 4, enchantment: 0 },
  { id: 'T5_BAG', name: 'Сумка (T5)', category: 'bags', subcategory: 'bag', tier: 5, enchantment: 0 },
  { id: 'T6_BAG', name: 'Сумка (T6)', category: 'bags', subcategory: 'bag', tier: 6, enchantment: 0 },
  { id: 'T7_BAG', name: 'Сумка (T7)', category: 'bags', subcategory: 'bag', tier: 7, enchantment: 0 },
  { id: 'T8_BAG', name: 'Сумка (T8)', category: 'bags', subcategory: 'bag', tier: 8, enchantment: 0 },
  // Accessories
  { id: 'T4_CAPE', name: 'Плащ (T4)', category: 'accessories', subcategory: 'cape', tier: 4, enchantment: 0 },
  { id: 'T5_CAPE', name: 'Плащ (T5)', category: 'accessories', subcategory: 'cape', tier: 5, enchantment: 0 },
  { id: 'T6_CAPE', name: 'Плащ (T6)', category: 'accessories', subcategory: 'cape', tier: 6, enchantment: 0 },
  { id: 'T4_MOUNT_HORSE', name: 'Лошадь (T4)', category: 'mounts', subcategory: 'horse', tier: 4, enchantment: 0 },
  { id: 'T5_MOUNT_HORSE', name: 'Лошадь (T5)', category: 'mounts', subcategory: 'horse', tier: 5, enchantment: 0 },
  { id: 'T6_MOUNT_HORSE', name: 'Лошадь (T6)', category: 'mounts', subcategory: 'horse', tier: 6, enchantment: 0 },
  { id: 'T4_TOOL_PICKAXE', name: 'Кирка (T4)', category: 'tools', subcategory: 'pickaxe', tier: 4, enchantment: 0 },
  { id: 'T5_TOOL_PICKAXE', name: 'Кирка (T5)', category: 'tools', subcategory: 'pickaxe', tier: 5, enchantment: 0 },
  { id: 'T4_TOOL_LUMBERJACK', name: 'Топор лесоруба (T4)', category: 'tools', subcategory: 'axe', tier: 4, enchantment: 0 },
  { id: 'T5_TOOL_LUMBERJACK', name: 'Топор лесоруба (T5)', category: 'tools', subcategory: 'axe', tier: 5, enchantment: 0 },
];

export const ITEM_MAP: Record<string, ItemInfo> = Object.fromEntries(
  POPULAR_ITEMS.map(item => [item.id, item])
);

// Get all item IDs for API calls (grouped for URL length limits)
export function getItemBatches(batchSize = 20): string[][] {
  const ids = POPULAR_ITEMS.map(i => i.id);
  const batches: string[][] = [];
  for (let i = 0; i < ids.length; i += batchSize) {
    batches.push(ids.slice(i, i + batchSize));
  }
  return batches;
}

export function formatItemId(id: string): string {
  return ITEM_MAP[id]?.name ?? id;
}

export function getItemCategory(id: string): string {
  return ITEM_MAP[id]?.category ?? 'other';
}

export function getTierFromId(id: string): number {
  const match = id.match(/^T(\d)/);
  return match ? parseInt(match[1]) : 0;
}

export function getItemIconUrl(itemId: string, quality = 1, size = 64): string {
  // Keep one canonical URL per item to maximize browser cache hits.
  const canonicalSize = 64;
  void quality;
  void size;
  return `https://render.albiononline.com/v1/item/${encodeURIComponent(itemId)}.png?size=${canonicalSize}`;
}
