import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CITY_COORDS, CITY_COLORS, CITIES } from '../data/items';
import { formatSilver } from '../services/arbitrage';
import { ArbitrageRoute } from '../types';
import { ItemIcon } from './ItemIcon';

export function MapTab() {
  const { filteredRoutes } = useApp();
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [hoveredRoute, setHoveredRoute] = useState<ArbitrageRoute | null>(null);

  const cities = CITIES.filter(c => c !== 'Black Market');

  // Get top routes for each city pair
  const routeMap = new Map<string, ArbitrageRoute>();
  filteredRoutes.slice(0, 50).forEach(route => {
    const key = [route.buy_city, route.sell_city].sort().join('→');
    const existing = routeMap.get(key);
    if (!existing || route.profit_after_tax > existing.profit_after_tax) {
      routeMap.set(key, route);
    }
  });

  const cityRoutes = selectedCity
    ? filteredRoutes.filter(r => r.buy_city === selectedCity || r.sell_city === selectedCity).slice(0, 10)
    : filteredRoutes.slice(0, 5);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Map SVG */}
        <div className="lg:col-span-2 card p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            🗺 Карта торговых маршрутов
          </h3>
          <div className="relative w-full" style={{ paddingTop: '65%' }}>
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 75"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Background */}
              <defs>
                <radialGradient id="bgGrad" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="#1a2744" />
                  <stop offset="100%" stopColor="#0d1424" />
                </radialGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <rect width="100" height="75" fill="url(#bgGrad)" rx="2" />

              {/* Grid lines */}
              {[...Array(10)].map((_, i) => (
                <line key={`h${i}`} x1="0" y1={i * 7.5} x2="100" y2={i * 7.5} stroke="#ffffff08" strokeWidth="0.2" />
              ))}
              {[...Array(10)].map((_, i) => (
                <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="75" stroke="#ffffff08" strokeWidth="0.2" />
              ))}

              {/* Trade route lines */}
              {Array.from(routeMap.entries()).map(([key, route]) => {
                const from = CITY_COORDS[route.buy_city];
                const to = CITY_COORDS[route.sell_city];
                if (!from || !to) return null;

                const profit = route.profit_after_tax;
                const maxProfit = filteredRoutes[0]?.profit_after_tax ?? 1;
                const intensity = Math.min(1, profit / maxProfit);
                const strokeWidth = 0.3 + intensity * 1.2;
                const opacity = 0.2 + intensity * 0.7;
                const color = intensity > 0.7 ? '#10B981' : intensity > 0.4 ? '#F59E0B' : '#6B7280';

                const isHovered = hoveredRoute?.id === route.id;

                // Curved path
                const mx = (from.x + to.x) / 2;
                const my = (from.y + to.y) / 2 - 8;

                return (
                  <g key={key}>
                    <path
                      d={`M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`}
                      stroke={color}
                      strokeWidth={isHovered ? strokeWidth * 2 : strokeWidth}
                      fill="none"
                      opacity={isHovered ? 1 : opacity}
                      strokeDasharray={isHovered ? 'none' : '0.5 1'}
                      className="transition-all duration-200 cursor-pointer"
                      onMouseEnter={() => setHoveredRoute(route)}
                      onMouseLeave={() => setHoveredRoute(null)}
                      filter={isHovered ? 'url(#glow)' : undefined}
                    />
                    {/* Arrow */}
                    {isHovered && (
                      <circle
                        cx={mx}
                        cy={my + 2}
                        r="0.8"
                        fill={color}
                        opacity={0.9}
                      />
                    )}
                  </g>
                );
              })}

              {/* City nodes */}
              {cities.map(city => {
                const coord = CITY_COORDS[city];
                if (!coord) return null;
                const isSelected = selectedCity === city;
                const color = CITY_COLORS[city] ?? '#6B7280';
                const cityRouteCount = filteredRoutes.filter(
                  r => r.buy_city === city || r.sell_city === city
                ).length;

                return (
                  <g
                    key={city}
                    className="cursor-pointer"
                    onClick={() => setSelectedCity(selectedCity === city ? null : city)}
                  >
                    {/* Pulse ring */}
                    {isSelected && (
                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r="5"
                        fill="none"
                        stroke={color}
                        strokeWidth="0.5"
                        opacity="0.5"
                        className="animate-ping"
                      />
                    )}
                    {/* Outer ring */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={isSelected ? 4 : 3}
                      fill={color}
                      opacity="0.2"
                      className="transition-all"
                    />
                    {/* City dot */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={isSelected ? 2.5 : 2}
                      fill={color}
                      className="transition-all"
                      filter="url(#glow)"
                    />
                    {/* Activity indicator */}
                    {cityRouteCount > 0 && (
                      <circle
                        cx={coord.x + 2}
                        cy={coord.y - 2}
                        r="0.8"
                        fill="#10B981"
                      />
                    )}
                    {/* Label */}
                    <text
                      x={coord.x}
                      y={coord.y + 5.5}
                      textAnchor="middle"
                      fontSize="2.2"
                      fill="white"
                      opacity="0.9"
                      fontFamily="Inter, sans-serif"
                      fontWeight={isSelected ? '700' : '400'}
                    >
                      {city === 'Fort Sterling' ? 'Ft. Sterling' : city}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1.5">
              <span className="w-8 h-0.5 bg-emerald-500 inline-block" />
              <span>Высокая прибыль</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-8 h-0.5 bg-amber-400 inline-block" />
              <span>Средняя</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-8 h-0.5 bg-gray-500 inline-block" />
              <span>Низкая</span>
            </div>
          </div>

          {/* Hovered route info */}
          {hoveredRoute && (
            <div className="mt-3 p-3 rounded-xl bg-gray-900/80 backdrop-blur text-white text-xs flex items-center gap-3">
              <span className="font-semibold">{hoveredRoute.item_name}</span>
              <span className="text-gray-400">{hoveredRoute.buy_city} → {hoveredRoute.sell_city}</span>
              <span className="text-emerald-400 font-bold ml-auto">+{formatSilver(hoveredRoute.profit_after_tax)}</span>
            </div>
          )}
        </div>

        {/* City routes panel */}
        <div className="card p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
            {selectedCity ? `📍 ${selectedCity}` : '🏆 Топ маршруты'}
          </h3>
          {selectedCity && (
            <button
              onClick={() => setSelectedCity(null)}
              className="text-xs text-orange-500 hover:underline mb-3 block"
            >
              ← Показать все
            </button>
          )}
          <div className="space-y-2">
            {cityRoutes.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">
                Нет доступных маршрутов
              </p>
            ) : (
              cityRoutes.map((route, i) => (
                <div
                  key={route.id}
                  className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-orange-50 dark:hover:bg-white/10 transition-colors cursor-pointer group"
                  onMouseEnter={() => setHoveredRoute(route)}
                  onMouseLeave={() => setHoveredRoute(null)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-gray-400 mb-0.5">#{i + 1}</div>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <ItemIcon itemId={route.item_id} quality={route.quality} size={24} className="w-6 h-6 flex-shrink-0" />
                        <div className="text-xs font-semibold text-gray-700 dark:text-gray-200 truncate group-hover:text-orange-500 dark:group-hover:text-amber-400 transition-colors">
                          {route.item_name}
                        </div>
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        <span style={{ color: CITY_COLORS[route.buy_city] }}>{route.buy_city}</span>
                        {' → '}
                        <span style={{ color: CITY_COLORS[route.sell_city] }}>{route.sell_city}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                        +{formatSilver(route.profit_after_tax)}
                      </div>
                      <div className="text-xs text-gray-400">+{route.profit_percent}%</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* City stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        {cities.map(city => {
          const buyRoutes = filteredRoutes.filter(r => r.buy_city === city);
          const sellRoutes = filteredRoutes.filter(r => r.sell_city === city);
          const bestProfit = Math.max(
            ...buyRoutes.map(r => r.profit_after_tax),
            ...sellRoutes.map(r => r.profit_after_tax),
            0
          );

          return (
            <button
              key={city}
              onClick={() => setSelectedCity(selectedCity === city ? null : city)}
              className={`card p-3 text-left transition-all hover:scale-[1.02] ${
                selectedCity === city ? 'ring-2 ring-orange-400' : ''
              }`}
            >
              <div
                className="w-3 h-3 rounded-full mb-2"
                style={{ backgroundColor: CITY_COLORS[city] }}
              />
              <div className="text-xs font-bold text-gray-700 dark:text-gray-200 truncate">{city}</div>
              <div className="text-xs text-gray-400 mt-0.5">
                {buyRoutes.length + sellRoutes.length} марш.
              </div>
              {bestProfit > 0 && (
                <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                  {formatSilver(bestProfit)}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
