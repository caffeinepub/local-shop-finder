import React from 'react';
import { ShoppingCart, GraduationCap, BookOpen, Pill, LayoutGrid } from 'lucide-react';
import { type CategoryKey } from '../lib/shopData';

export type FilterCategory = CategoryKey | 'all';

interface CategoryFilterBarProps {
  activeCategory: FilterCategory;
  setActiveCategory: (cat: FilterCategory) => void;
  counts: Record<FilterCategory, number>;
}

const FILTERS: {
  key: FilterCategory;
  label: string;
  icon: React.ReactNode;
  btnClass: string;
}[] = [
  {
    key: 'all',
    label: 'All',
    icon: <LayoutGrid className="w-4 h-4" />,
    btnClass: 'filter-btn-all',
  },
  {
    key: 'grocery',
    label: 'Grocery',
    icon: <ShoppingCart className="w-4 h-4" />,
    btnClass: 'filter-btn-grocery',
  },
  {
    key: 'tuitionCenter',
    label: 'Tuition Center',
    icon: <GraduationCap className="w-4 h-4" />,
    btnClass: 'filter-btn-tuition',
  },
  {
    key: 'bookStore',
    label: 'Book Store',
    icon: <BookOpen className="w-4 h-4" />,
    btnClass: 'filter-btn-bookstore',
  },
  {
    key: 'pharmacy',
    label: 'Pharmacy',
    icon: <Pill className="w-4 h-4" />,
    btnClass: 'filter-btn-pharmacy',
  },
];

const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  activeCategory,
  setActiveCategory,
  counts,
}) => {
  return (
    <div className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-none">
          {FILTERS.map((filter) => {
            const isActive = activeCategory === filter.key;
            return (
              <button
                key={filter.key}
                onClick={() => setActiveCategory(filter.key)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium
                  whitespace-nowrap transition-all duration-150 flex-shrink-0
                  ${filter.btnClass} ${isActive ? 'active shadow-xs' : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'}
                `}
                aria-pressed={isActive}
              >
                {filter.icon}
                <span>{filter.label}</span>
                <span
                  className={`
                    inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-semibold
                    ${isActive ? 'bg-white/25 text-inherit' : 'bg-muted text-muted-foreground'}
                  `}
                >
                  {counts[filter.key]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilterBar;
