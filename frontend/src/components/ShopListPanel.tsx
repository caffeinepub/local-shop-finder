import React from 'react';
import { Store } from 'lucide-react';
import { type Shop } from '../lib/shopData';
import ShopCard from './ShopCard';

interface ShopListPanelProps {
  shops: Shop[];
  selectedShopId: number | null;
  onSelectShop: (id: number) => void;
}

const ShopListPanel: React.FC<ShopListPanelProps> = ({
  shops,
  selectedShopId,
  onSelectShop,
}) => {
  return (
    <div className="flex flex-col h-full">
      {/* Panel header */}
      <div className="px-4 py-3 border-b border-border bg-card flex-shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-semibold text-foreground text-sm">
            Nearby Shops
          </h2>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {shops.length} found
          </span>
        </div>
      </div>

      {/* Scrollable list */}
      <div className="flex-1 overflow-y-auto">
        {shops.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-16 px-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Store className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-semibold text-foreground mb-1">No shops found</p>
            <p className="text-sm text-muted-foreground">
              Try selecting a different category
            </p>
          </div>
        ) : (
          <div className="p-3 space-y-3">
            {shops.map((shop) => (
              <ShopCard
                key={shop.id}
                shop={shop}
                isSelected={selectedShopId === shop.id}
                onClick={() => onSelectShop(shop.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopListPanel;
