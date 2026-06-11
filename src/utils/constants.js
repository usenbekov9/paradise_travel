export const CATEGORY_KEYS = [
  'all',
  'issykKul',
  'cholponAta',
  'karakol',
  'jetiOguz',
  'skazkaCanyon',
  'alaArcha',
  'sonKul',
  'grigorievGorge',
  'semenovGorge',
  'buranaTower',
  'tashRabat',
  'horseRiding',
  'boatTours',
  'paragliding',
  'hiking',
  'jeepTours',
  'cultural',
  'photography',
  'camping',
];

export const SORT_OPTION_KEYS = [
  { value: 'default', labelKey: 'sort.default' },
  { value: 'price-asc', labelKey: 'sort.priceAsc' },
  { value: 'price-desc', labelKey: 'sort.priceDesc' },
  { value: 'duration-asc', labelKey: 'sort.durationAsc' },
  { value: 'duration-desc', labelKey: 'sort.durationDesc' },
];

export const PRICE_RANGE_KEYS = [
  { value: 'all', labelKey: 'price.all', min: 0, max: Infinity },
  { value: 'budget', labelKey: 'price.budget', min: 0, max: 100 },
  { value: 'mid', labelKey: 'price.mid', min: 100, max: 300 },
  { value: 'premium', labelKey: 'price.premium', min: 300, max: 600 },
  { value: 'luxury', labelKey: 'price.luxury', min: 600, max: Infinity },
];

export const FAVORITES_KEY = 'paradise-travel-favorites';
export const THEME_KEY = 'paradise-travel-theme';

export const NAV_LINK_KEYS = [
  { path: '/', labelKey: 'nav.home' },
  { path: '/tours', labelKey: 'nav.tours' },
  { path: '/about', labelKey: 'nav.about' },
  { path: '/contact', labelKey: 'nav.contact' },
];

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80';

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80',
  'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=600&q=80',
  'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&q=80',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80',
];

export const COMPANY = {
  name: 'Paradise Travel Kyrgyzstan',
  email: 'info@paradisetravel.kg',
  phone: '+996 XXX XXX XXX',
  address: 'Bishkek, Kyrgyzstan',
};

export const SOCIAL_LINKS = [
  { id: 'instagram', url: 'https://instagram.com', color: 'from-pink-500 to-purple-600' },
  { id: 'facebook', url: 'https://facebook.com', color: 'from-blue-600 to-blue-700' },
  { id: 'tiktok', url: 'https://tiktok.com', color: 'from-slate-800 to-slate-900' },
  { id: 'youtube', url: 'https://youtube.com', color: 'from-red-600 to-red-700' },
];

export const MAP_DESTINATIONS = [
  { nameKey: 'destinations.issykKul', x: '75%', y: '45%' },
  { nameKey: 'destinations.sonKul', x: '55%', y: '55%' },
  { nameKey: 'destinations.alaArcha', x: '25%', y: '40%' },
  { nameKey: 'destinations.jetiOguz', x: '78%', y: '48%' },
  { nameKey: 'destinations.karakol', x: '82%', y: '42%' },
];
