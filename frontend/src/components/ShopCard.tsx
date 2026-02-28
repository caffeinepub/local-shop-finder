import React from 'react';
import { MapPin, Phone, Globe, ChevronRight } from 'lucide-react';
import { type Shop, CATEGORY_COLORS, CATEGORY_LABELS } from '../lib/shopData';

interface ShopCardProps {
  shop: Shop;
  isSelected: boolean;
  onClick: () => void;
}

const ShopCard: React.FC<ShopCardProps> = ({ shop, isSelected, onClick }) => {
  const catInfo = CATEGORY_COLORS[shop.category];

  return (
    <article
      onClick={onClick}
      className={`
        bg-card rounded-xl border cursor-pointer transition-all duration-150 animate-fade-in
        ${isSelected
          ? 'border-primary/60 shadow-card-hover ring-2 ring-primary/20'
          : 'border-border shadow-card hover:shadow-card-hover hover:border-border'
        }
      `}
    >
      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-foreground text-base leading-snug truncate">
              {shop.name}
            </h3>
            <span
              className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-semibold ${catInfo.badge}`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: catInfo.dot }}
              />
              {CATEGORY_LABELS[shop.category]}
            </span>
          </div>
          <ChevronRight
            className={`w-4 h-4 flex-shrink-0 mt-1 transition-colors ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}
          />
        </div>

        {/* Address */}
        <div className="flex items-start gap-2 text-sm text-muted-foreground mb-3">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
          <span className="leading-snug">{shop.address}</span>
        </div>

        {/* Actions row */}
        <div className="flex items-center gap-2 pt-2 border-t border-border">
          <a
            href={`tel:${shop.phoneNumber}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <Phone className="w-3.5 h-3.5" />
            Contact
          </a>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Phone className="w-3 h-3" />
            {shop.phoneNumber}
          </span>
          {shop.website && (
            <a
              href={`https://${shop.website}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Globe className="w-3 h-3" />
              <span className="hidden sm:inline">Website</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ShopCard;
