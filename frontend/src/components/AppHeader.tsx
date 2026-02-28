import React from 'react';
import { MapPin } from 'lucide-react';

const AppHeader: React.FC = () => {
  return (
    <header className="bg-card border-b border-border shadow-xs sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <img
                src="/assets/generated/shop-finder-logo.dim_256x256.png"
                alt="Local Shop Finder Logo"
                className="w-10 h-10 rounded-xl object-contain"
                onError={(e) => {
                  // Fallback if image doesn't load
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground leading-tight tracking-tight">
                Local Shop Finder
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Discover shops near you
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">New York, NY</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
