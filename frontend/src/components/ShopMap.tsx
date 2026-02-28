import React, { useEffect, useRef } from 'react';
import { type Shop, CATEGORY_COLORS } from '../lib/shopData';

interface ShopMapProps {
  shops: Shop[];
  selectedShopId: number | null;
  onSelectShop: (id: number) => void;
}

// We use the Google Maps Embed API with a static map approach
// Since we don't have a Google Maps API key, we'll use OpenStreetMap via iframe
// and render a custom SVG overlay for markers

const ShopMap: React.FC<ShopMapProps> = ({ shops, selectedShopId, onSelectShop }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate bounding box for the shops
  const getBounds = () => {
    if (shops.length === 0) {
      return { minLat: 40.705, maxLat: 40.720, minLng: -74.012, maxLng: -73.998 };
    }
    const lats = shops.map((s) => s.latitude);
    const lngs = shops.map((s) => s.longitude);
    const padding = 0.003;
    return {
      minLat: Math.min(...lats) - padding,
      maxLat: Math.max(...lats) + padding,
      minLng: Math.min(...lngs) - padding,
      maxLng: Math.max(...lngs) + padding,
    };
  };

  const bounds = getBounds();
  const centerLat = (bounds.minLat + bounds.maxLat) / 2;
  const centerLng = (bounds.minLng + bounds.maxLng) / 2;

  // Build OpenStreetMap embed URL
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bounds.minLng},${bounds.minLat},${bounds.maxLng},${bounds.maxLat}&layer=mapnik`;

  // Convert lat/lng to percentage position within the bounding box
  const toPercent = (lat: number, lng: number) => {
    const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    const y = ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100;
    return { x, y };
  };

  return (
    <div className="flex flex-col h-full">
      {/* Map header */}
      <div className="px-4 py-3 border-b border-border bg-card flex-shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-semibold text-foreground text-sm">
            Map View
          </h2>
          <span className="text-xs text-muted-foreground">
            {shops.length} location{shops.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Map container */}
      <div ref={containerRef} className="relative flex-1 overflow-hidden bg-muted">
        {/* OpenStreetMap iframe */}
        <iframe
          title="Shop Map"
          src={osmUrl}
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* SVG overlay for markers */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {shops.map((shop) => {
            const { x, y } = toPercent(shop.latitude, shop.longitude);
            const color = CATEGORY_COLORS[shop.category].dot;
            const isSelected = selectedShopId === shop.id;
            return (
              <g key={shop.id} style={{ pointerEvents: 'all', cursor: 'pointer' }}>
                {/* Drop shadow */}
                <circle
                  cx={x}
                  cy={y + 0.5}
                  r={isSelected ? 2.8 : 2.2}
                  fill="rgba(0,0,0,0.18)"
                />
                {/* Outer ring for selected */}
                {isSelected && (
                  <circle
                    cx={x}
                    cy={y}
                    r={3.8}
                    fill="none"
                    stroke={color}
                    strokeWidth="0.6"
                    opacity="0.5"
                  />
                )}
                {/* Main marker */}
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? 2.6 : 2}
                  fill={color}
                  stroke="white"
                  strokeWidth={isSelected ? '0.7' : '0.5'}
                  onClick={() => onSelectShop(shop.id)}
                />
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 bg-card/95 backdrop-blur-sm rounded-xl border border-border shadow-card p-2.5 space-y-1.5">
          {Object.entries(CATEGORY_COLORS).map(([key, val]) => {
            const hasShops = shops.some((s) => s.category === key);
            if (!hasShops) return null;
            return (
              <div key={key} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0 border border-white/50"
                  style={{ backgroundColor: val.dot }}
                />
                <span className="text-xs text-foreground font-medium">{val.label}</span>
              </div>
            );
          })}
        </div>

        {/* Selected shop tooltip */}
        {selectedShopId !== null && (() => {
          const shop = shops.find((s) => s.id === selectedShopId);
          if (!shop) return null;
          const { x, y } = toPercent(shop.latitude, shop.longitude);
          return (
            <div
              className="absolute bg-card border border-border rounded-lg shadow-card-hover px-3 py-2 pointer-events-none z-10 max-w-[180px]"
              style={{
                left: `${Math.min(Math.max(x, 5), 75)}%`,
                top: `${Math.max(y - 12, 2)}%`,
                transform: 'translateX(-50%)',
              }}
            >
              <p className="text-xs font-semibold text-foreground truncate">{shop.name}</p>
              <p className="text-xs text-muted-foreground truncate">{shop.address}</p>
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default ShopMap;
