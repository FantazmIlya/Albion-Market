import { useState, useMemo } from 'react';
import { Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { POPULAR_ITEMS, CITIES, CITY_COLORS } from '../data/items';
import { formatSilver } from '../services/arbitrage';
import { generatePriceHistory, generateGoldHistory } from '../services/mockData';
import { ItemIcon } from './ItemIcon';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';

export function HistoryTab() {
  const { state, dispatch } = useApp();
  const [selectedItemId, setSelectedItemId] = useState(POPULAR_ITEMS[0]?.id ?? '');
  const [selectedCities, setSelectedCities] = useState(['Caerleon', 'Bridgewatch']);
  const [timeRange, setTimeRange] = useState<30 | 7 | 1>(7);

  const cities = CITIES.filter(c => c !== 'Black Market');

  const chartData = useMemo(() => {
    const histories = selectedCities.map(city => ({
      city,
      data: generatePriceHistory(selectedItemId, city),
    }));

    const length = histories[0]?.data.length ?? 0;
    const points = timeRange === 1 ? 24 : timeRange;

    return Array.from({ length: Math.min(points, length) }, (_, i) => {
      const idx = length - Math.min(points, length) + i;
      const entry: Record<string, string | number> = {
        date: new Date(histories[0]?.data[idx]?.timestamp ?? '').toLocaleDateString('ru-RU', {
          month: 'short', day: 'numeric'
        }),
      };
      histories.forEach(h => {
        entry[h.city] = h.data[idx]?.price ?? 0;
      });
      return entry;
    });
  }, [selectedItemId, selectedCities, timeRange]);

  const goldData = useMemo(() => generateGoldHistory().slice(-timeRange), [timeRange]);

  const toggleCity = (city: string) => {
    setSelectedCities(prev =>
      prev.includes(city)
        ? prev.filter(c => c !== city)
        : [...prev, city]
    );
  };

  const isPremium30 = timeRange === 30 && !state.filters.isPremium;

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="card p-4 space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label className="filter-label">Предмет</label>
            <select
              value={selectedItemId}
              onChange={e => setSelectedItemId(e.target.value)}
              className="filter-select mt-1"
            >
              {POPULAR_ITEMS.map(item => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="filter-label">Период</label>
            <div className="flex gap-1 mt-1">
              {([1, 7, 30] as const).map(days => {
                const isLocked = days === 30 && !state.filters.isPremium;
                return (
                  <button
                    key={days}
                    onClick={() => {
                      if (isLocked) {
                        dispatch({ type: 'SET_TAB', payload: 'premium' });
                        return;
                      }
                      setTimeRange(days);
                    }}
                    className={`relative px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      timeRange === days
                        ? 'bg-orange-500 text-white'
                        : 'bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300'
                    } ${isLocked ? 'opacity-60' : ''}`}
                  >
                    {days === 1 ? '24ч' : `${days}д`}
                    {isLocked && <Crown className="w-3 h-3 inline ml-1 text-amber-500" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* City checkboxes */}
        <div>
          <label className="filter-label mb-2">Города</label>
          <div className="flex gap-2 flex-wrap">
            {cities.map(city => (
              <button
                key={city}
                onClick={() => toggleCity(city)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCities.includes(city)
                    ? 'text-white shadow-sm'
                    : 'bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400'
                }`}
                style={selectedCities.includes(city) ? { backgroundColor: CITY_COLORS[city] } : {}}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Price chart */}
      <div className="card p-4">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <ItemIcon itemId={selectedItemId} size={34} className="w-[34px] h-[34px]" />
          <span>История цен: {POPULAR_ITEMS.find(i => i.id === selectedItemId)?.name}</span>
        </h3>

        {isPremium30 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Crown className="w-12 h-12 text-amber-400 mb-4" />
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
              Premium функция
            </h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 max-w-xs">
              История за 30 дней доступна в Premium подписке. Бесплатно доступна история за 7 дней.
            </p>
            <button
              onClick={() => dispatch({ type: 'SET_TAB', payload: 'premium' })}
              className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-sm font-semibold rounded-full shadow-md hover:scale-105 transition-all"
            >
              ✦ Получить Premium
            </button>
          </div>
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb20" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: '#9CA3AF' }}
                  tickLine={false}
                  axisLine={false}
                  interval={Math.max(1, Math.floor(chartData.length / 6))}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#9CA3AF' }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v: number) => formatSilver(v)}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(17, 24, 39, 0.9)',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#F9FAFB',
                  }}
                />
                <Legend
                  formatter={(value) => (
                    <span style={{ color: CITY_COLORS[value] ?? '#666', fontSize: 12 }}>
                      {value}
                    </span>
                  )}
                />
                {selectedCities.map(city => (
                  <Line
                    key={city}
                    type="monotone"
                    dataKey={city}
                    stroke={CITY_COLORS[city] ?? '#666'}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Gold price chart */}
      <div className="card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800 dark:text-white">
            💰 Цена золота (серебро/золото)
          </h3>
          <span className="text-2xl font-black text-amber-500">
            {goldData[goldData.length - 1]?.price?.toLocaleString('ru-RU') ?? '—'}
          </span>
        </div>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={goldData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb20" />
              <XAxis
                dataKey="timestamp"
                tickFormatter={(v: string) => new Date(v).toLocaleDateString('ru-RU', { month: 'short', day: 'numeric' })}
                tick={{ fontSize: 10, fill: '#9CA3AF' }}
                tickLine={false}
                axisLine={false}
                interval={6}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#9CA3AF' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: 'rgba(17, 24, 39, 0.9)',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#F59E0B"
                strokeWidth={2.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
