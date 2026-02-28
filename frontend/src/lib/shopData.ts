export type CategoryKey = 'grocery' | 'tuitionCenter' | 'bookStore' | 'pharmacy';

export interface Shop {
  id: number;
  name: string;
  category: CategoryKey;
  address: string;
  latitude: number;
  longitude: number;
  phoneNumber: string;
  website?: string;
}

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  grocery: 'Grocery',
  tuitionCenter: 'Tuition Center',
  bookStore: 'Book Store',
  pharmacy: 'Pharmacy',
};

export const CATEGORY_COLORS: Record<CategoryKey, { dot: string; badge: string; label: string }> = {
  grocery: {
    dot: '#22c55e',
    badge: 'category-grocery',
    label: 'Grocery',
  },
  tuitionCenter: {
    dot: '#3b82f6',
    badge: 'category-tuition',
    label: 'Tuition Center',
  },
  bookStore: {
    dot: '#f59e0b',
    badge: 'category-bookstore',
    label: 'Book Store',
  },
  pharmacy: {
    dot: '#ef4444',
    badge: 'category-pharmacy',
    label: 'Pharmacy',
  },
};

// Static shop data mirroring the backend's sample data (extended with more entries)
export const ALL_SHOPS: Shop[] = [
  // Grocery
  {
    id: 0,
    name: 'Fresh Mart',
    category: 'grocery',
    address: '123 Main St, New York, NY',
    latitude: 40.7128,
    longitude: -74.006,
    phoneNumber: '123-456-7890',
    website: 'www.freshmart.com',
  },
  {
    id: 4,
    name: 'Green Valley Grocers',
    category: 'grocery',
    address: '88 Broadway Ave, New York, NY',
    latitude: 40.7145,
    longitude: -74.009,
    phoneNumber: '212-555-0101',
    website: 'www.greenvalleygrocers.com',
  },
  {
    id: 5,
    name: 'City Fresh Market',
    category: 'grocery',
    address: '200 Park Row, New York, NY',
    latitude: 40.7112,
    longitude: -74.0075,
    phoneNumber: '212-555-0202',
    website: 'www.cityfreshmarket.com',
  },
  // Tuition Centers
  {
    id: 1,
    name: 'Math Wizards',
    category: 'tuitionCenter',
    address: '456 Elm St, New York, NY',
    latitude: 40.7138,
    longitude: -74.005,
    phoneNumber: '987-654-3210',
    website: 'www.mathwizards.com',
  },
  {
    id: 6,
    name: 'Bright Minds Academy',
    category: 'tuitionCenter',
    address: '310 West St, New York, NY',
    latitude: 40.7155,
    longitude: -74.0065,
    phoneNumber: '212-555-0303',
    website: 'www.brightmindsacademy.com',
  },
  {
    id: 7,
    name: 'Excel Learning Center',
    category: 'tuitionCenter',
    address: '77 Liberty St, New York, NY',
    latitude: 40.7098,
    longitude: -74.0085,
    phoneNumber: '212-555-0404',
    website: 'www.excellearning.com',
  },
  // Book Stores
  {
    id: 2,
    name: 'Book Haven',
    category: 'bookStore',
    address: '789 Oak St, New York, NY',
    latitude: 40.7148,
    longitude: -74.004,
    phoneNumber: '555-123-4567',
    website: 'www.bookhaven.com',
  },
  {
    id: 8,
    name: 'The Reading Nook',
    category: 'bookStore',
    address: '45 Fulton St, New York, NY',
    latitude: 40.7108,
    longitude: -74.0055,
    phoneNumber: '212-555-0505',
    website: 'www.thereadingnook.com',
  },
  {
    id: 9,
    name: 'Pages & Stories',
    category: 'bookStore',
    address: '160 Nassau St, New York, NY',
    latitude: 40.7118,
    longitude: -74.0045,
    phoneNumber: '212-555-0606',
    website: 'www.pagesandstories.com',
  },
  // Pharmacies
  {
    id: 3,
    name: 'Health Plus Pharmacy',
    category: 'pharmacy',
    address: '321 Pine St, New York, NY',
    latitude: 40.7158,
    longitude: -74.003,
    phoneNumber: '444-987-6543',
    website: 'www.healthpluspharmacy.com',
  },
  {
    id: 10,
    name: 'MedCare Pharmacy',
    category: 'pharmacy',
    address: '500 Greenwich St, New York, NY',
    latitude: 40.7135,
    longitude: -74.0095,
    phoneNumber: '212-555-0707',
    website: 'www.medcarepharmacy.com',
  },
  {
    id: 11,
    name: 'QuickRx Drugs',
    category: 'pharmacy',
    address: '22 Cortlandt St, New York, NY',
    latitude: 40.7102,
    longitude: -74.0068,
    phoneNumber: '212-555-0808',
    website: 'www.quickrxdrugs.com',
  },
];
