import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Lock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { fetchPriceHistory } from '../../services/albionApi';
import { ITEM_NAMES, CITIES, CITY_COLORS } from '../../constants/items';
import { formatSilver } from '../../services/arbitrage';
import { PriceHistory } from '../../types';
import { cn } from '../../utils/cn';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const POPULAR_ITEMS = [
  'T4_ORE', 'T5_ORE', 'T6_ORE',
  'T4_WOOD', 'T5_WOOD', 'T6_WOOD',
  'T4_METALBAR', 'T5_METALBAR', 'T6_METALBAR',
  'T4_PLANKS', 'T5_PLANKS', 'T6_PLANKS',
  'T4_LEATHER', 'T5_LEATHER',
  'T4_CLOTH', 'T5_CLOTH',
  'T4_BAG', 'T5_BAG',
  'T5_POTION_HEALING', 'T6_POTION_HEALING',
  'T5_MEAL_PIE', 'T6_MEAL_PIE',
];

const TIME_SCALES = [
  { label: '1ч', value: 1 as const },
  { label: '6ч', value: 6 as const },
  { label: '24ч', value: 24 as const },
];

const DISPLAY_COLORS = [
  '#F59E0B', '#3B82F6', '#10B981', '#8B5CF6', '#EF4444', '#EC4899', '#6B7280'
];

export default function HistoryView() {
  const [selectedItem, setSelectedItem] = useState<string>('T5_ORE');
  const [selectedCities, setSelectedCities] = useState<string[]>(['Caerleon', 'Bridgewatch']);
  const [timeScale, setTimeScale] = useState<1 | 6 | 24>(24);
  const [history, setHistory] = useState<PriceHistory[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [isPremium] = useState(false); // Demo: locked for non-premium

  const filteredItems = POPULAR_ITEMS.filter(id => {
    const name = ITEM_NAMES[id] || id;
    const q = search.toLowerCase();
    return name.toLowerCase().includes(q) || id.toLowerCase().includes(q);
  });

  useEffect(() => {
    if (!selectedItem || selectedCities.length === 0) return;
    loadHistory();
  }, [selectedItem, selectedCities, timeScale]);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const allHistory: PriceHistory[] = [];
      for (const city of selectedCities) {
        const data = await fetchPriceHistory([selectedItem], city, timeScale);
        allHistory.push(...data);
      }

      setHistory(allHistory);
    } catch (err) {
      console.error('History load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleCity = (city: string) => {
    setSelectedCities(prev =>
      prev.includes(city) ? prev.filter(c => c !== city) : [...prev, city]
    );
  };

  // Merge all city data into chart format
  const chartData = (() => {
    if (history.length === 0) return [];
    const allTimestamps = new Set<string>();
    history.forEach(h => h.timestamps.forEach(t => allTimestamps.add(t)));
    const sorted = Array.from(allTimestamps).sort();

    return sorted.map(ts => {
      const point: Record<string, unknown> = {
        time: ts,
        label: format(new Date(ts), timeScale === 1 ? 'HH:mm' : 'dd MMM HH:mm', { locale: ru }),
      };
      history.forEach((h) => {
        const tsIdx = h.timestamps.indexOf(ts);
        const cityName = h.location.replace(' Market', '');
        point[cityName] = tsIdx >= 0 ? h.prices_avg[tsIdx] : null;
      });
      return point;
    });
  })();

  const formatTooltip = (value: unknown) => typeof value === 'number' ? formatSilver(value) : String(value);

  return (
    <div className="space-y-4">
      {/* Premium Banner */}
      {!isPremium && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 p-4 rounded-2xl
            bg-gradient-to-r from-violet-500 to-purple-600 text-white"
        >
          <Lock className="w-5 h-5 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-sm">История за 30 дней — функция Premium</p>
            <p className="text-violet-200 text-xs mt-0.5">Базовый просмотр доступен. Апгрейдитесь для полной истории</p>
          </div>
          <button className="px-4 py-2 bg-white text-violet-600 rounded-xl text-sm font-bold hover:bg-violet-50 transition-colors">
            Premium
          </button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Item Selector */}
        <div className="lg:col-span-1 rounded-2xl bg-white dark:bg-gray-800/80 
          border border-gray-200/60 dark:border-gray-700/50 overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-gray-700/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Поиск..."
                className="w-full pl-8 pr-3 py-2 text-xs rounded-lg
                  bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600
                  text-gray-900 dark:text-white focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>
          <div className="overflow-y-auto max-h-96 divide-y divide-gray-100 dark:divide-gray-700/50">
            {filteredItems.map(id => (
              <button
                key={id}
                onClick={() => setSelectedItem(id)}
                className={cn(
                  'w-full text-left px-4 py-3 text-xs transition-colors',
                  selectedItem === id
                    ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 font-semibold border-r-2 border-amber-500'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                )}
              >
                {ITEM_NAMES[id] || id}
              </button>
            ))}
          </div>
        </div>

        {/* Chart Area */}
        <div className="lg:col-span-3 space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap gap-3">
            {/* Cities */}
            <div className="flex gap-2 flex-wrap">
              {CITIES.filter(c => c !== 'Black Market').map((city) => (
                <button
                  key={city}
                  onClick={() => toggleCity(city)}
                  className={cn(
                    'px-3 py-1.5 rounded-xl text-xs font-medium border transition-all',
                    selectedCities.includes(city)
                      ? 'text-white border-transparent'
                      : 'bg-white dark:bg-gray-800 text-gray-500 border-gray-200 dark:border-gray-700'
                  )}
                  style={selectedCities.includes(city) ? { backgroundColor: CITY_COLORS[city] || '#6B7280' } : {}}
                >
                  {city}
                </button>
              ))}
            </div>

            {/* Time Scale */}
            <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 ml-auto">
              {TIME_SCALES.map(ts => (
                <button
                  key={ts.value}
                  onClick={() => setTimeScale(ts.value)}
                  className={cn(
                    'px-3 py-1 rounded-lg text-xs font-medium transition-all',
                    timeScale === ts.value
                      ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white'
                      : 'text-gray-500'
                  )}
                >
                  {ts.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="rounded-2xl bg-white dark:bg-gray-800/80 
            border border-gray-200/60 dark:border-gray-700/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {ITEM_NAMES[selectedItem] || selectedItem}
                </h3>
                <p className="text-xs text-gray-400">Средняя цена продажи по времени</p>
              </div>
              {loading && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-amber-500/30 border-t-amber-500 rounded-full"
                />
              )}
            </div>

            {chartData.length === 0 && !loading ? (
              <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                <div className="text-3xl mb-2">📉</div>
                <p className="text-sm">Нет данных для выбранных параметров</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,163,175,0.2)" />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                    tickLine={false}
                    axisLine={false}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={v => formatSilver(v)}
                    width={60}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17,24,39,0.9)',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: 'white',
                    }}
                    formatter={formatTooltip}
                    labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
                  />
                  {selectedCities.map((city, idx) => {
                    const cityName = city.replace(' Market', '');
                    return (
                      <Line
                        key={city}
                        type="monotone"
                        dataKey={cityName}
                        stroke={CITY_COLORS[city] || DISPLAY_COLORS[idx % DISPLAY_COLORS.length]}
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4 }}
                        connectNulls={false}
                        name={city}
                      />
                    );
                  })}
                </LineChart>
              </ResponsiveContainer>
            )}

            {/* Legend */}
            <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700/50">
              {selectedCities.map(city => (
                <div key={city} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CITY_COLORS[city] }} />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{city}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
