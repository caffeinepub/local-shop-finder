import React, { useState, useMemo } from 'react';
import { Heart } from 'lucide-react';
import AppHeader from './components/AppHeader';
import CategoryFilterBar, { type FilterCategory } from './components/CategoryFilterBar';
import ShopMap from './components/ShopMap';
import ShopListPanel from './components/ShopListPanel';
import { ALL_SHOPS, type CategoryKey } from './lib/shopData';

function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [selectedShopId, setSelectedShopId] = useState<number | null>(null);

  const filteredShops = useMemo(() => {
    if (activeCategory === 'all') return ALL_SHOPS;
    return ALL_SHOPS.filter((shop) => shop.category === (activeCategory as CategoryKey));
  }, [activeCategory]);

  const counts = useMemo(() => {
    const all = ALL_SHOPS.length;
    const grocery = ALL_SHOPS.filter((s) => s.category === 'grocery').length;
    const tuitionCenter = ALL_SHOPS.filter((s) => s.category === 'tuitionCenter').length;
    const bookStore = ALL_SHOPS.filter((s) => s.category === 'bookStore').length;
    const pharmacy = ALL_SHOPS.filter((s) => s.category === 'pharmacy').length;
    return { all, grocery, tuitionCenter, bookStore, pharmacy };
  }, []);

  const handleSelectShop = (id: number) => {
    setSelectedShopId((prev) => (prev === id ? null : id));
  };

  const handleCategoryChange = (cat: FilterCategory) => {
    setActiveCategory(cat);
    setSelectedShopId(null);
  };

  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'local-shop-finder'
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <AppHeader />

      {/* Category Filter Bar */}
      <CategoryFilterBar
        activeCategory={activeCategory}
        setActiveCategory={handleCategoryChange}
        counts={counts}
      />

      {/* Main content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row gap-4 h-full" style={{ minHeight: 'calc(100vh - 200px)' }}>
          {/* Map panel */}
          <div className="lg:flex-1 rounded-2xl border border-border overflow-hidden shadow-card bg-card flex flex-col"
            style={{ minHeight: '380px', height: 'calc(100vh - 220px)', maxHeight: '700px' }}
          >
            <ShopMap
              shops={filteredShops}
              selectedShopId={selectedShopId}
              onSelectShop={handleSelectShop}
            />
          </div>

          {/* Shop list panel */}
          <div
            className="lg:w-96 xl:w-[420px] rounded-2xl border border-border overflow-hidden shadow-card bg-card flex flex-col"
            style={{ minHeight: '380px', height: 'calc(100vh - 220px)', maxHeight: '700px' }}
          >
            <ShopListPanel
              shops={filteredShops}
              selectedShopId={selectedShopId}
              onSelectShop={handleSelectShop}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>© {year} Local Shop Finder. All rights reserved.</span>
            <span className="flex items-center gap-1">
              Built with{' '}
              <Heart className="w-3 h-3 text-pharmacy inline fill-pharmacy" />{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:underline"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
