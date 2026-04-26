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
  Thetford: '#8B5CF6',
  Lymhurst: '#10B981',
  Bridgewatch: '#F59E0B',
  Martlock: '#3B82F6',
  'Fort Sterling': '#6B7280',
  Caerleon: '#EF4444',
  Brecilien: '#EC4899',
  'Black Market': '#1F2937',
};

export const CITY_EMOJI: Record<string, string> = {
  Thetford: '🟣',
  Lymhurst: '🟢',
  Bridgewatch: '🟡',
  Martlock: '🔵',
  'Fort Sterling': '⚪',
  Caerleon: '🔴',
  Brecilien: '🩷',
  'Black Market': '⚫',
};

export const CATEGORIES = [
  { id: 'weapon', name: 'Оружие', emoji: '⚔️' },
  { id: 'armor', name: 'Броня', emoji: '🛡️' },
  { id: 'resource', name: 'Ресурсы', emoji: '🪨' },
  { id: 'food', name: 'Еда', emoji: '🍖' },
  { id: 'potion', name: 'Зелья', emoji: '🧪' },
  { id: 'mount', name: 'Маунты', emoji: '🐎' },
  { id: 'bag', name: 'Сумки', emoji: '🎒' },
  { id: 'tool', name: 'Инструменты', emoji: '⚒️' },
  { id: 'furniture', name: 'Мебель', emoji: '🪑' },
  { id: 'material', name: 'Материалы', emoji: '📦' },
] as const;

// Key items for arbitrage - popular tradeable items
export const TRADEABLE_ITEMS = [
  // Bags
  'T4_BAG', 'T5_BAG', 'T6_BAG', 'T7_BAG', 'T8_BAG',
  // Resources - Ore
  'T3_ORE', 'T4_ORE', 'T5_ORE', 'T6_ORE', 'T7_ORE', 'T8_ORE',
  // Resources - Wood
  'T3_WOOD', 'T4_WOOD', 'T5_WOOD', 'T6_WOOD', 'T7_WOOD', 'T8_WOOD',
  // Resources - Hide
  'T3_HIDE', 'T4_HIDE', 'T5_HIDE', 'T6_HIDE', 'T7_HIDE', 'T8_HIDE',
  // Resources - Fiber
  'T3_FIBER', 'T4_FIBER', 'T5_FIBER', 'T6_FIBER', 'T7_FIBER', 'T8_FIBER',
  // Resources - Rock
  'T3_ROCK', 'T4_ROCK', 'T5_ROCK', 'T6_ROCK', 'T7_ROCK', 'T8_ROCK',
  // Refined - Metal Bar
  'T3_METALBAR', 'T4_METALBAR', 'T5_METALBAR', 'T6_METALBAR', 'T7_METALBAR', 'T8_METALBAR',
  // Refined - Planks
  'T3_PLANKS', 'T4_PLANKS', 'T5_PLANKS', 'T6_PLANKS', 'T7_PLANKS', 'T8_PLANKS',
  // Refined - Leather
  'T3_LEATHER', 'T4_LEATHER', 'T5_LEATHER', 'T6_LEATHER', 'T7_LEATHER', 'T8_LEATHER',
  // Refined - Cloth
  'T3_CLOTH', 'T4_CLOTH', 'T5_CLOTH', 'T6_CLOTH', 'T7_CLOTH', 'T8_CLOTH',
  // Refined - Stone Block
  'T3_STONEBLOCK', 'T4_STONEBLOCK', 'T5_STONEBLOCK', 'T6_STONEBLOCK', 'T7_STONEBLOCK', 'T8_STONEBLOCK',
  // Food
  'T3_FOOD_BREAD', 'T4_FOOD_BREAD', 'T5_FOOD_BREAD',
  'T3_FOOD_TURKEY', 'T4_FOOD_TURKEY', 'T5_FOOD_TURKEY',
  'T3_FOOD_CHEESE', 'T4_FOOD_CHEESE', 'T5_FOOD_CHEESE',
  'T4_MEAL_OMELETTE', 'T5_MEAL_OMELETTE', 'T6_MEAL_OMELETTE',
  'T4_MEAL_PIE', 'T5_MEAL_PIE', 'T6_MEAL_PIE',
  'T4_MEAL_STEW', 'T5_MEAL_STEW', 'T6_MEAL_STEW',
  'T4_MEAL_SALAD', 'T5_MEAL_SALAD', 'T6_MEAL_SALAD',
  'T4_MEAL_SOUP', 'T5_MEAL_SOUP', 'T6_MEAL_SOUP',
  'T4_MEAL_ROAST', 'T5_MEAL_ROAST', 'T6_MEAL_ROAST',
  // Potions
  'T3_POTION_HEALING', 'T4_POTION_HEALING', 'T5_POTION_HEALING', 'T6_POTION_HEALING', 'T7_POTION_HEALING', 'T8_POTION_HEALING',
  'T3_POTION_ENERGY', 'T4_POTION_ENERGY', 'T5_POTION_ENERGY', 'T6_POTION_ENERGY', 'T7_POTION_ENERGY', 'T8_POTION_ENERGY',
  'T3_POTION_REVIVE', 'T4_POTION_REVIVE', 'T5_POTION_REVIVE', 'T6_POTION_REVIVE', 'T7_POTION_REVIVE', 'T8_POTION_REVIVE',
  'T3_POTION_MOB_SLOWAURA', 'T4_POTION_MOB_SLOWAURA', 'T5_POTION_MOB_SLOWAURA',
  'T4_POTION_STONESKIN', 'T5_POTION_STONESKIN', 'T6_POTION_STONESKIN',
  // Weapons - Swords
  'T4_MAIN_SWORD', 'T5_MAIN_SWORD', 'T6_MAIN_SWORD', 'T7_MAIN_SWORD', 'T8_MAIN_SWORD',
  'T4_2H_CLAYMORE', 'T5_2H_CLAYMORE', 'T6_2H_CLAYMORE', 'T7_2H_CLAYMORE', 'T8_2H_CLAYMORE',
  // Weapons - Axes
  'T4_MAIN_AXE', 'T5_MAIN_AXE', 'T6_MAIN_AXE', 'T7_MAIN_AXE', 'T8_MAIN_AXE',
  'T4_2H_AXE', 'T5_2H_AXE', 'T6_2H_AXE', 'T7_2H_AXE', 'T8_2H_AXE',
  // Weapons - Bows
  'T4_2H_BOW', 'T5_2H_BOW', 'T6_2H_BOW', 'T7_2H_BOW', 'T8_2H_BOW',
  // Weapons - Staffs
  'T4_MAIN_NATURESTAFF', 'T5_MAIN_NATURESTAFF', 'T6_MAIN_NATURESTAFF', 'T7_MAIN_NATURESTAFF',
  'T4_MAIN_HOLYSTAFF', 'T5_MAIN_HOLYSTAFF', 'T6_MAIN_HOLYSTAFF', 'T7_MAIN_HOLYSTAFF',
  'T4_MAIN_FIRESTAFF', 'T5_MAIN_FIRESTAFF', 'T6_MAIN_FIRESTAFF', 'T7_MAIN_FIRESTAFF',
  'T4_MAIN_ARCANESTAFF', 'T5_MAIN_ARCANESTAFF', 'T6_MAIN_ARCANESTAFF', 'T7_MAIN_ARCANESTAFF',
  'T4_MAIN_CURSEDSTAFF', 'T5_MAIN_CURSEDSTAFF', 'T6_MAIN_CURSEDSTAFF', 'T7_MAIN_CURSEDSTAFF',
  'T4_2H_FROSTSTAFF', 'T5_2H_FROSTSTAFF', 'T6_2H_FROSTSTAFF', 'T7_2H_FROSTSTAFF',
  // Armor - Plate
  'T4_HEAD_PLATE_SET1', 'T5_HEAD_PLATE_SET1', 'T6_HEAD_PLATE_SET1', 'T7_HEAD_PLATE_SET1', 'T8_HEAD_PLATE_SET1',
  'T4_ARMOR_PLATE_SET1', 'T5_ARMOR_PLATE_SET1', 'T6_ARMOR_PLATE_SET1', 'T7_ARMOR_PLATE_SET1', 'T8_ARMOR_PLATE_SET1',
  'T4_SHOES_PLATE_SET1', 'T5_SHOES_PLATE_SET1', 'T6_SHOES_PLATE_SET1', 'T7_SHOES_PLATE_SET1', 'T8_SHOES_PLATE_SET1',
  // Armor - Leather
  'T4_HEAD_LEATHER_SET1', 'T5_HEAD_LEATHER_SET1', 'T6_HEAD_LEATHER_SET1', 'T7_HEAD_LEATHER_SET1', 'T8_HEAD_LEATHER_SET1',
  'T4_ARMOR_LEATHER_SET1', 'T5_ARMOR_LEATHER_SET1', 'T6_ARMOR_LEATHER_SET1', 'T7_ARMOR_LEATHER_SET1', 'T8_ARMOR_LEATHER_SET1',
  'T4_SHOES_LEATHER_SET1', 'T5_SHOES_LEATHER_SET1', 'T6_SHOES_LEATHER_SET1', 'T7_SHOES_LEATHER_SET1', 'T8_SHOES_LEATHER_SET1',
  // Armor - Cloth
  'T4_HEAD_CLOTH_SET1', 'T5_HEAD_CLOTH_SET1', 'T6_HEAD_CLOTH_SET1', 'T7_HEAD_CLOTH_SET1', 'T8_HEAD_CLOTH_SET1',
  'T4_ARMOR_CLOTH_SET1', 'T5_ARMOR_CLOTH_SET1', 'T6_ARMOR_CLOTH_SET1', 'T7_ARMOR_CLOTH_SET1', 'T8_ARMOR_CLOTH_SET1',
  'T4_SHOES_CLOTH_SET1', 'T5_SHOES_CLOTH_SET1', 'T6_SHOES_CLOTH_SET1', 'T7_SHOES_CLOTH_SET1', 'T8_SHOES_CLOTH_SET1',
  // Off-hand
  'T4_OFF_SHIELD', 'T5_OFF_SHIELD', 'T6_OFF_SHIELD', 'T7_OFF_SHIELD', 'T8_OFF_SHIELD',
  'T4_OFF_BOOK', 'T5_OFF_BOOK', 'T6_OFF_BOOK', 'T7_OFF_BOOK', 'T8_OFF_BOOK',
  // Mounts
  'T3_MOUNT_HORSE', 'T4_MOUNT_HORSE', 'T5_MOUNT_HORSE',
  'T3_MOUNT_OX', 'T4_MOUNT_OX', 'T5_MOUNT_OX',
  // Tools
  'T3_TOOL_PICKAXE', 'T4_TOOL_PICKAXE', 'T5_TOOL_PICKAXE', 'T6_TOOL_PICKAXE',
  'T3_TOOL_LUMBERJACK', 'T4_TOOL_LUMBERJACK', 'T5_TOOL_LUMBERJACK', 'T6_TOOL_LUMBERJACK',
  'T3_TOOL_SKINNER', 'T4_TOOL_SKINNER', 'T5_TOOL_SKINNER', 'T6_TOOL_SKINNER',
  'T3_TOOL_FISHINGROD', 'T4_TOOL_FISHINGROD', 'T5_TOOL_FISHINGROD', 'T6_TOOL_FISHINGROD',
];

export const ITEM_NAMES: Record<string, string> = {
  // Bags
  T4_BAG: 'Adept\'s Bag',
  T5_BAG: 'Expert\'s Bag',
  T6_BAG: 'Master\'s Bag',
  T7_BAG: 'Grandmaster\'s Bag',
  T8_BAG: 'Elder\'s Bag',
  // Ore
  T3_ORE: 'Rough Stone',
  T4_ORE: 'Limestone',
  T5_ORE: 'Sandstone',
  T6_ORE: 'Travertine',
  T7_ORE: 'Granite',
  T8_ORE: 'Slate',
  // Wood
  T3_WOOD: 'Birch',
  T4_WOOD: 'Chestnut',
  T5_WOOD: 'Pine',
  T6_WOOD: 'Cedar',
  T7_WOOD: 'Bloodoak',
  T8_WOOD: 'Ashenbark',
  // Hide
  T3_HIDE: 'Thin Hide',
  T4_HIDE: 'Medium Hide',
  T5_HIDE: 'Heavy Hide',
  T6_HIDE: 'Robust Hide',
  T7_HIDE: 'Thick Hide',
  T8_HIDE: 'Resilient Hide',
  // Fiber
  T3_FIBER: 'Cotton',
  T4_FIBER: 'Flax',
  T5_FIBER: 'Hemp',
  T6_FIBER: 'Skyflower',
  T7_FIBER: 'Redleaf Cotton',
  T8_FIBER: 'Sunflax',
  // Rock
  T3_ROCK: 'Rough Stone',
  T4_ROCK: 'Limestone',
  T5_ROCK: 'Sandstone',
  T6_ROCK: 'Travertine',
  T7_ROCK: 'Granite',
  T8_ROCK: 'Slate',
  // Metal Bar
  T3_METALBAR: 'Bronze Bar',
  T4_METALBAR: 'Steel Bar',
  T5_METALBAR: 'Titanium Steel Bar',
  T6_METALBAR: 'Runite Steel Bar',
  T7_METALBAR: 'Meteorite Steel Bar',
  T8_METALBAR: 'Adamantine Steel Bar',
  // Planks
  T3_PLANKS: 'Birch Planks',
  T4_PLANKS: 'Chestnut Planks',
  T5_PLANKS: 'Pine Planks',
  T6_PLANKS: 'Cedar Planks',
  T7_PLANKS: 'Bloodoak Planks',
  T8_PLANKS: 'Ashenbark Planks',
  // Leather
  T3_LEATHER: 'Worked Leather',
  T4_LEATHER: 'Cured Leather',
  T5_LEATHER: 'Hardened Leather',
  T6_LEATHER: 'Reinforced Leather',
  T7_LEATHER: 'Fortified Leather',
  T8_LEATHER: 'Embroidered Leather',
  // Cloth
  T3_CLOTH: 'Simple Cloth',
  T4_CLOTH: 'Neat Cloth',
  T5_CLOTH: 'Fine Cloth',
  T6_CLOTH: 'Ornate Cloth',
  T7_CLOTH: 'Lavish Cloth',
  T8_CLOTH: 'Opulent Cloth',
  // Stone Block
  T3_STONEBLOCK: 'Roughly Hewn Stone Block',
  T4_STONEBLOCK: 'Limestone Block',
  T5_STONEBLOCK: 'Sandstone Block',
  T6_STONEBLOCK: 'Travertine Block',
  T7_STONEBLOCK: 'Granite Block',
  T8_STONEBLOCK: 'Slate Block',
  // Food
  T3_FOOD_BREAD: 'Bread',
  T4_FOOD_BREAD: 'Adept\'s Bread',
  T5_FOOD_BREAD: 'Expert\'s Bread',
  T3_FOOD_TURKEY: 'Roasted Turkey',
  T4_FOOD_TURKEY: 'Adept\'s Roasted Turkey',
  T5_FOOD_TURKEY: 'Expert\'s Roasted Turkey',
  T3_FOOD_CHEESE: 'Cheese',
  T4_FOOD_CHEESE: 'Adept\'s Cheese',
  T5_FOOD_CHEESE: 'Expert\'s Cheese',
  T4_MEAL_OMELETTE: 'Adept\'s Omelette',
  T5_MEAL_OMELETTE: 'Expert\'s Omelette',
  T6_MEAL_OMELETTE: 'Master\'s Omelette',
  T4_MEAL_PIE: 'Adept\'s Pie',
  T5_MEAL_PIE: 'Expert\'s Pie',
  T6_MEAL_PIE: 'Master\'s Pie',
  T4_MEAL_STEW: 'Adept\'s Stew',
  T5_MEAL_STEW: 'Expert\'s Stew',
  T6_MEAL_STEW: 'Master\'s Stew',
  T4_MEAL_SALAD: 'Adept\'s Salad',
  T5_MEAL_SALAD: 'Expert\'s Salad',
  T6_MEAL_SALAD: 'Master\'s Salad',
  T4_MEAL_SOUP: 'Adept\'s Soup',
  T5_MEAL_SOUP: 'Expert\'s Soup',
  T6_MEAL_SOUP: 'Master\'s Soup',
  T4_MEAL_ROAST: 'Adept\'s Roast',
  T5_MEAL_ROAST: 'Expert\'s Roast',
  T6_MEAL_ROAST: 'Master\'s Roast',
  // Potions
  T3_POTION_HEALING: 'Minor Healing Potion',
  T4_POTION_HEALING: 'Healing Potion',
  T5_POTION_HEALING: 'Major Healing Potion',
  T6_POTION_HEALING: 'Strong Healing Potion',
  T7_POTION_HEALING: 'Powerful Healing Potion',
  T8_POTION_HEALING: 'Gigantic Healing Potion',
  T3_POTION_ENERGY: 'Minor Energy Potion',
  T4_POTION_ENERGY: 'Energy Potion',
  T5_POTION_ENERGY: 'Major Energy Potion',
  T6_POTION_ENERGY: 'Strong Energy Potion',
  T7_POTION_ENERGY: 'Powerful Energy Potion',
  T8_POTION_ENERGY: 'Gigantic Energy Potion',
  T3_POTION_REVIVE: 'Minor Revive Potion',
  T4_POTION_REVIVE: 'Revive Potion',
  T5_POTION_REVIVE: 'Major Revive Potion',
  T6_POTION_REVIVE: 'Strong Revive Potion',
  T7_POTION_REVIVE: 'Powerful Revive Potion',
  T8_POTION_REVIVE: 'Gigantic Revive Potion',
  T3_POTION_MOB_SLOWAURA: 'Minor Invisibility Potion',
  T4_POTION_MOB_SLOWAURA: 'Invisibility Potion',
  T5_POTION_MOB_SLOWAURA: 'Major Invisibility Potion',
  T4_POTION_STONESKIN: 'Stoneskin Potion',
  T5_POTION_STONESKIN: 'Major Stoneskin Potion',
  T6_POTION_STONESKIN: 'Strong Stoneskin Potion',
  // Weapons
  T4_MAIN_SWORD: 'Adept\'s Sword',
  T5_MAIN_SWORD: 'Expert\'s Sword',
  T6_MAIN_SWORD: 'Master\'s Sword',
  T7_MAIN_SWORD: 'Grandmaster\'s Sword',
  T8_MAIN_SWORD: 'Elder\'s Sword',
  T4_2H_CLAYMORE: 'Adept\'s Claymore',
  T5_2H_CLAYMORE: 'Expert\'s Claymore',
  T6_2H_CLAYMORE: 'Master\'s Claymore',
  T7_2H_CLAYMORE: 'Grandmaster\'s Claymore',
  T8_2H_CLAYMORE: 'Elder\'s Claymore',
  T4_MAIN_AXE: 'Adept\'s Axe',
  T5_MAIN_AXE: 'Expert\'s Axe',
  T6_MAIN_AXE: 'Master\'s Axe',
  T7_MAIN_AXE: 'Grandmaster\'s Axe',
  T8_MAIN_AXE: 'Elder\'s Axe',
  T4_2H_AXE: 'Adept\'s Battle Axe',
  T5_2H_AXE: 'Expert\'s Battle Axe',
  T6_2H_AXE: 'Master\'s Battle Axe',
  T7_2H_AXE: 'Grandmaster\'s Battle Axe',
  T8_2H_AXE: 'Elder\'s Battle Axe',
  T4_2H_BOW: 'Adept\'s Bow',
  T5_2H_BOW: 'Expert\'s Bow',
  T6_2H_BOW: 'Master\'s Bow',
  T7_2H_BOW: 'Grandmaster\'s Bow',
  T8_2H_BOW: 'Elder\'s Bow',
  T4_MAIN_NATURESTAFF: 'Adept\'s Nature Staff',
  T5_MAIN_NATURESTAFF: 'Expert\'s Nature Staff',
  T6_MAIN_NATURESTAFF: 'Master\'s Nature Staff',
  T7_MAIN_NATURESTAFF: 'Grandmaster\'s Nature Staff',
  T4_MAIN_HOLYSTAFF: 'Adept\'s Holy Staff',
  T5_MAIN_HOLYSTAFF: 'Expert\'s Holy Staff',
  T6_MAIN_HOLYSTAFF: 'Master\'s Holy Staff',
  T7_MAIN_HOLYSTAFF: 'Grandmaster\'s Holy Staff',
  T4_MAIN_FIRESTAFF: 'Adept\'s Fire Staff',
  T5_MAIN_FIRESTAFF: 'Expert\'s Fire Staff',
  T6_MAIN_FIRESTAFF: 'Master\'s Fire Staff',
  T7_MAIN_FIRESTAFF: 'Grandmaster\'s Fire Staff',
  T4_MAIN_ARCANESTAFF: 'Adept\'s Arcane Staff',
  T5_MAIN_ARCANESTAFF: 'Expert\'s Arcane Staff',
  T6_MAIN_ARCANESTAFF: 'Master\'s Arcane Staff',
  T7_MAIN_ARCANESTAFF: 'Grandmaster\'s Arcane Staff',
  T4_MAIN_CURSEDSTAFF: 'Adept\'s Cursed Staff',
  T5_MAIN_CURSEDSTAFF: 'Expert\'s Cursed Staff',
  T6_MAIN_CURSEDSTAFF: 'Master\'s Cursed Staff',
  T7_MAIN_CURSEDSTAFF: 'Grandmaster\'s Cursed Staff',
  T4_2H_FROSTSTAFF: 'Adept\'s Frost Staff',
  T5_2H_FROSTSTAFF: 'Expert\'s Frost Staff',
  T6_2H_FROSTSTAFF: 'Master\'s Frost Staff',
  T7_2H_FROSTSTAFF: 'Grandmaster\'s Frost Staff',
  // Armor - Plate
  T4_HEAD_PLATE_SET1: 'Adept\'s Knight Helmet',
  T5_HEAD_PLATE_SET1: 'Expert\'s Knight Helmet',
  T6_HEAD_PLATE_SET1: 'Master\'s Knight Helmet',
  T7_HEAD_PLATE_SET1: 'Grandmaster\'s Knight Helmet',
  T8_HEAD_PLATE_SET1: 'Elder\'s Knight Helmet',
  T4_ARMOR_PLATE_SET1: 'Adept\'s Knight Armor',
  T5_ARMOR_PLATE_SET1: 'Expert\'s Knight Armor',
  T6_ARMOR_PLATE_SET1: 'Master\'s Knight Armor',
  T7_ARMOR_PLATE_SET1: 'Grandmaster\'s Knight Armor',
  T8_ARMOR_PLATE_SET1: 'Elder\'s Knight Armor',
  T4_SHOES_PLATE_SET1: 'Adept\'s Knight Boots',
  T5_SHOES_PLATE_SET1: 'Expert\'s Knight Boots',
  T6_SHOES_PLATE_SET1: 'Master\'s Knight Boots',
  T7_SHOES_PLATE_SET1: 'Grandmaster\'s Knight Boots',
  T8_SHOES_PLATE_SET1: 'Elder\'s Knight Boots',
  // Armor - Leather
  T4_HEAD_LEATHER_SET1: 'Adept\'s Hellion Hood',
  T5_HEAD_LEATHER_SET1: 'Expert\'s Hellion Hood',
  T6_HEAD_LEATHER_SET1: 'Master\'s Hellion Hood',
  T7_HEAD_LEATHER_SET1: 'Grandmaster\'s Hellion Hood',
  T8_HEAD_LEATHER_SET1: 'Elder\'s Hellion Hood',
  T4_ARMOR_LEATHER_SET1: 'Adept\'s Hellion Jacket',
  T5_ARMOR_LEATHER_SET1: 'Expert\'s Hellion Jacket',
  T6_ARMOR_LEATHER_SET1: 'Master\'s Hellion Jacket',
  T7_ARMOR_LEATHER_SET1: 'Grandmaster\'s Hellion Jacket',
  T8_ARMOR_LEATHER_SET1: 'Elder\'s Hellion Jacket',
  T4_SHOES_LEATHER_SET1: 'Adept\'s Hellion Shoes',
  T5_SHOES_LEATHER_SET1: 'Expert\'s Hellion Shoes',
  T6_SHOES_LEATHER_SET1: 'Master\'s Hellion Shoes',
  T7_SHOES_LEATHER_SET1: 'Grandmaster\'s Hellion Shoes',
  T8_SHOES_LEATHER_SET1: 'Elder\'s Hellion Shoes',
  // Armor - Cloth
  T4_HEAD_CLOTH_SET1: 'Adept\'s Mage Cowl',
  T5_HEAD_CLOTH_SET1: 'Expert\'s Mage Cowl',
  T6_HEAD_CLOTH_SET1: 'Master\'s Mage Cowl',
  T7_HEAD_CLOTH_SET1: 'Grandmaster\'s Mage Cowl',
  T8_HEAD_CLOTH_SET1: 'Elder\'s Mage Cowl',
  T4_ARMOR_CLOTH_SET1: 'Adept\'s Mage Robe',
  T5_ARMOR_CLOTH_SET1: 'Expert\'s Mage Robe',
  T6_ARMOR_CLOTH_SET1: 'Master\'s Mage Robe',
  T7_ARMOR_CLOTH_SET1: 'Grandmaster\'s Mage Robe',
  T8_ARMOR_CLOTH_SET1: 'Elder\'s Mage Robe',
  T4_SHOES_CLOTH_SET1: 'Adept\'s Mage Sandals',
  T5_SHOES_CLOTH_SET1: 'Expert\'s Mage Sandals',
  T6_SHOES_CLOTH_SET1: 'Master\'s Mage Sandals',
  T7_SHOES_CLOTH_SET1: 'Grandmaster\'s Mage Sandals',
  T8_SHOES_CLOTH_SET1: 'Elder\'s Mage Sandals',
  // Off-hand
  T4_OFF_SHIELD: 'Adept\'s Shield',
  T5_OFF_SHIELD: 'Expert\'s Shield',
  T6_OFF_SHIELD: 'Master\'s Shield',
  T7_OFF_SHIELD: 'Grandmaster\'s Shield',
  T8_OFF_SHIELD: 'Elder\'s Shield',
  T4_OFF_BOOK: 'Adept\'s Tome of Spells',
  T5_OFF_BOOK: 'Expert\'s Tome of Spells',
  T6_OFF_BOOK: 'Master\'s Tome of Spells',
  T7_OFF_BOOK: 'Grandmaster\'s Tome of Spells',
  T8_OFF_BOOK: 'Elder\'s Tome of Spells',
  // Mounts
  T3_MOUNT_HORSE: 'Journeyman\'s Horse',
  T4_MOUNT_HORSE: 'Adept\'s Horse',
  T5_MOUNT_HORSE: 'Expert\'s Horse',
  T3_MOUNT_OX: 'Journeyman\'s Ox',
  T4_MOUNT_OX: 'Adept\'s Ox',
  T5_MOUNT_OX: 'Expert\'s Ox',
  // Tools
  T3_TOOL_PICKAXE: 'Journeyman\'s Pickaxe',
  T4_TOOL_PICKAXE: 'Adept\'s Pickaxe',
  T5_TOOL_PICKAXE: 'Expert\'s Pickaxe',
  T6_TOOL_PICKAXE: 'Master\'s Pickaxe',
  T3_TOOL_LUMBERJACK: 'Journeyman\'s Lumberjack Axe',
  T4_TOOL_LUMBERJACK: 'Adept\'s Lumberjack Axe',
  T5_TOOL_LUMBERJACK: 'Expert\'s Lumberjack Axe',
  T6_TOOL_LUMBERJACK: 'Master\'s Lumberjack Axe',
  T3_TOOL_SKINNER: 'Journeyman\'s Skinning Knife',
  T4_TOOL_SKINNER: 'Adept\'s Skinning Knife',
  T5_TOOL_SKINNER: 'Expert\'s Skinning Knife',
  T6_TOOL_SKINNER: 'Master\'s Skinning Knife',
  T3_TOOL_FISHINGROD: 'Journeyman\'s Fishing Rod',
  T4_TOOL_FISHINGROD: 'Adept\'s Fishing Rod',
  T5_TOOL_FISHINGROD: 'Expert\'s Fishing Rod',
  T6_TOOL_FISHINGROD: 'Master\'s Fishing Rod',
};

export const ITEM_CATEGORIES: Record<string, string> = {};

// Auto-populate categories from item IDs
Object.keys(ITEM_NAMES).forEach(id => {
  if (id.includes('_BAG')) ITEM_CATEGORIES[id] = 'bag';
  else if (id.includes('_ORE') || id.includes('_WOOD') || id.includes('_HIDE') || id.includes('_FIBER') || id.includes('_ROCK')) ITEM_CATEGORIES[id] = 'resource';
  else if (id.includes('_METALBAR') || id.includes('_PLANKS') || id.includes('_LEATHER') || id.includes('_CLOTH') || id.includes('_STONEBLOCK')) ITEM_CATEGORIES[id] = 'material';
  else if (id.includes('_FOOD') || id.includes('_MEAL')) ITEM_CATEGORIES[id] = 'food';
  else if (id.includes('_POTION')) ITEM_CATEGORIES[id] = 'potion';
  else if (id.includes('_MOUNT')) ITEM_CATEGORIES[id] = 'mount';
  else if (id.includes('_TOOL')) ITEM_CATEGORIES[id] = 'tool';
  else if (id.includes('_HEAD_') || id.includes('_ARMOR_') || id.includes('_SHOES_') || id.includes('_OFF_')) ITEM_CATEGORIES[id] = 'armor';
  else ITEM_CATEGORIES[id] = 'weapon';
});

export const TAX_RATES = {
  PREMIUM: 0.03,
  NON_PREMIUM: 0.075,
  SETUP_FEE: 0.03,
};

export const API_BASE_URL = 'https://www.albion-online-data.com/api/v2/stats';
export const RENDER_API_URL = 'https://render.albiononline.com/v1/item';
export const CACHE_DURATION_MS = 2 * 60 * 1000; // 2 minutes
export const REFRESH_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes
