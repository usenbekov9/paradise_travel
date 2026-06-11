import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { sections } from './locale-sections.mjs';
import { tourItems, tourItemsPart2 } from './locale-tours.mjs';

const dir = join(dirname(fileURLToPath(import.meta.url)), '../src/locales');
mkdirSync(dir, { recursive: true });

function pick(obj, lang) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map((item) => pick(item, lang));
  if (obj.en !== undefined && obj.ru !== undefined && obj.kg !== undefined) {
    return obj[lang];
  }
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[k] = pick(v, lang);
  return out;
}

const base = {
  brand: {
    name: { en: 'Paradise Travel Kyrgyzstan', ru: 'Paradise Travel Кыргызстан', kg: 'Paradise Travel Кыргызстан' },
    shortName: { en: 'Paradise Travel', ru: 'Paradise Travel', kg: 'Paradise Travel' },
    slogan: { en: 'Discover the Heart of Central Asia', ru: 'Откройте сердце Центральной Азии', kg: 'Борбордук Азиянын жүрөгүн ачыңыз' },
    tagline: { en: 'Pearl of Central Asia', ru: 'Жемчужина Центральной Азии', kg: 'Борбордук Азиянын маржаны' },
  },
  nav: {
    home: { en: 'Home', ru: 'Главная', kg: 'Башкы бет' },
    tours: { en: 'Tours', ru: 'Туры', kg: 'Турлар' },
    about: { en: 'About', ru: 'О нас', kg: 'Биз жөнүндө' },
    contact: { en: 'Contact', ru: 'Контакты', kg: 'Байланыш' },
    favorites: { en: 'Favorites', ru: 'Избранное', kg: 'Тандалгандар' },
    bookTour: { en: 'Book a Tour', ru: 'Забронировать тур', kg: 'Турду брондоо' },
    openMenu: { en: 'Open menu', ru: 'Открыть меню', kg: 'Менюну ачуу' },
    closeMenu: { en: 'Close menu', ru: 'Закрыть меню', kg: 'Менюну жабуу' },
  },
  hero: {
    badge: { en: 'Pearl of Central Asia', ru: 'Жемчужина Центральной Азии', kg: 'Борбордук Азиянын маржаны' },
    title: { en: 'Discover the Heart of', ru: 'Откройте сердце', kg: 'Жүрөгүн ачыңыз' },
    titleHighlight: { en: 'Central Asia', ru: 'Центральной Азии', kg: 'Борбордук Азиянын' },
    subtitle: {
      en: 'From the crystal shores of Issyk-Kul to the nomadic yurt camps of Son-Kul, embark on unforgettable journeys through untouched mountain wilderness.',
      ru: 'От кристально чистых берегов Иссык-Куля до кочевых юртовых стоянок Сон-Куля — отправьтесь в незабываемое путешествие по нетронутой горной дикой природе.',
      kg: 'Ысык-Көлдүн таза жээгинен Сон-Көлдөгү көчмө боз үй лагерлерине чейин — тийбеген тоо жаратылышында унутулгус саякатка чыгыңыз.',
    },
    ctaPrimary: { en: 'Explore Tours', ru: 'Смотреть туры', kg: 'Турларды көрүү' },
    ctaSecondary: { en: 'Learn More', ru: 'Узнать больше', kg: 'Көбүрөөк билүү' },
    rating: { en: '4.9', ru: '4.9', kg: '4.9' },
  },
  common: {
    all: { en: 'All', ru: 'Все', kg: 'Баары' },
    loading: { en: 'Loading...', ru: 'Загрузка...', kg: 'Жүктөлүүдө...' },
    error: { en: 'Something went wrong', ru: 'Что-то пошло не так', kg: 'Ката кетти' },
    retry: { en: 'Try again', ru: 'Попробовать снова', kg: 'Кайра аракет кылуу' },
    reviews: { en: 'reviews', ru: 'отзывов', kg: 'пикир' },
    perPerson: { en: 'per person', ru: 'с человека', kg: 'адамга' },
    search: { en: 'Search tours...', ru: 'Поиск туров...', kg: 'Турларды издөө...' },
    noResults: { en: 'No tours found', ru: 'Туры не найдены', kg: 'Турлар табылган жок' },
    showing: { en: 'Showing', ru: 'Показано', kg: 'Көрсөтүлгөн' },
    tours: { en: 'tours', ru: 'туров', kg: 'тур' },
    aboutTour: { en: 'About This Tour', ru: 'Об этом туре', kg: 'Бул тур жөнүндө' },
    whatsIncluded: { en: "What's Included", ru: 'Что включено', kg: 'Эмне кирет' },
    photoGallery: { en: 'Photo Gallery', ru: 'Фотогалерея', kg: 'Сүрөт галереясы' },
    pricePerPerson: { en: 'Price per person', ru: 'Цена за человека', kg: 'Адамга баасы' },
    total: { en: 'Total', ru: 'Итого', kg: 'Жалпы' },
    estimatedTotal: { en: 'Estimated Total', ru: 'Примерная стоимость', kg: 'Болжолдуу сумма' },
    bookNow: { en: 'Book Now', ru: 'Забронировать', kg: 'Азыр брондоо' },
    clearAll: { en: 'Clear All', ru: 'Очистить все', kg: 'Баарын тазалоо' },
    browseTours: { en: 'Browse Tours', ru: 'Смотреть туры', kg: 'Турларды көрүү' },
    filters: { en: 'Filters', ru: 'Фильтры', kg: 'Чыпкалар' },
    categories: { en: 'Categories', ru: 'Категории', kg: 'Категориялар' },
    priceRange: { en: 'Price Range', ru: 'Ценовой диапазон', kg: 'Баа диапазону' },
    sortBy: { en: 'Sort by', ru: 'Сортировка', kg: 'Иреттөө' },
    viewAllTours: { en: 'View All Tours', ru: 'Все туры', kg: 'Бардык турлар' },
    loadingTours: { en: 'Loading tours...', ru: 'Загрузка туров...', kg: 'Турлар жүктөлүүдө...' },
    backToHome: { en: 'Back to Home', ru: 'На главную', kg: 'Башкы бетке' },
    exploreTours: { en: 'Explore Tours', ru: 'Смотреть туры', kg: 'Турларды көрүү' },
    contactUs: { en: 'Contact Us', ru: 'Связаться с нами', kg: 'Биз менен байланышыңыз' },
    sendMessage: { en: 'Send Message', ru: 'Отправить сообщение', kg: 'Билдирүү жөнөтүү' },
    sending: { en: 'Sending...', ru: 'Отправка...', kg: 'Жөнөтүлүүдө...' },
    processing: { en: 'Processing...', ru: 'Обработка...', kg: 'Иштетүүдө...' },
    gridView: { en: 'Grid view', ru: 'Сетка', kg: 'Тор көрүнүшү' },
    listView: { en: 'List view', ru: 'Список', kg: 'Тизме көрүнүшү' },
  },
  sort: {
    default: { en: 'Default', ru: 'По умолчанию', kg: 'Демейки' },
    priceAsc: { en: 'Price: Low to High', ru: 'Цена: по возрастанию', kg: 'Баасы: өсүү боюнча' },
    priceDesc: { en: 'Price: High to Low', ru: 'Цена: по убыванию', kg: 'Баасы: азайуу боюнча' },
    durationAsc: { en: 'Duration: Shortest', ru: 'Длительность: короткие', kg: 'Узактыгы: кыска' },
    durationDesc: { en: 'Duration: Longest', ru: 'Длительность: длинные', kg: 'Узактыгы: узун' },
  },
  price: {
    all: { en: 'All Prices', ru: 'Все цены', kg: 'Бардык баалар' },
    budget: { en: 'Budget (up to $100)', ru: 'Бюджет (до $100)', kg: 'Бюджет ($100 чейин)' },
    mid: { en: 'Mid-range ($100–$300)', ru: 'Средний ($100–$300)', kg: 'Орточо ($100–$300)' },
    premium: { en: 'Premium ($300–$600)', ru: 'Премиум ($300–$600)', kg: 'Премиум ($300–$600)' },
    luxury: { en: 'Luxury ($600+)', ru: 'Люкс ($600+)', kg: 'Люкс ($600+)' },
  },
  categories: {
    all: { en: 'All Categories', ru: 'Все категории', kg: 'Бардык категориялар' },
    issykKul: { en: 'Issyk-Kul Lake', ru: 'Озеро Иссык-Куль', kg: 'Ысык-Көл' },
    cholponAta: { en: 'Cholpon-Ata', ru: 'Чолпон-Ата', kg: 'Чолпон-Ата' },
    karakol: { en: 'Karakol', ru: 'Каракол', kg: 'Каракол' },
    jetiOguz: { en: 'Jeti-Oguz', ru: 'Джеты-Огуз', kg: 'Жеты-Өгүз' },
    skazkaCanyon: { en: 'Skazka Canyon', ru: 'Каньон Сказка', kg: 'Сказка каньону' },
    alaArcha: { en: 'Ala-Archa', ru: 'Ала-Арча', kg: 'Ала-Арча' },
    sonKul: { en: 'Son-Kul', ru: 'Сон-Куль', kg: 'Сон-Көл' },
    grigorievGorge: { en: 'Grigoriev Gorge', ru: 'Ущелье Григорьевка', kg: 'Григорьевка өрөөнү' },
    semenovGorge: { en: 'Semenov Gorge', ru: 'Ущелье Семёновка', kg: 'Семёновка өрөөнү' },
    buranaTower: { en: 'Burana Tower', ru: 'Башня Бурана', kg: 'Бурана мурасы' },
    tashRabat: { en: 'Tash-Rabat', ru: 'Таш-Рабат', kg: 'Таш-Рабат' },
    horseRiding: { en: 'Horse Riding', ru: 'Верховая езда', kg: 'Ат минүү' },
    boatTours: { en: 'Boat Tours', ru: 'Лодочные туры', kg: 'Кайык турлары' },
    paragliding: { en: 'Paragliding', ru: 'Парапланеризм', kg: 'Парапланеризм' },
    hiking: { en: 'Hiking & Trekking', ru: 'Пеший туризм', kg: 'Жөө туризми' },
    jeepTours: { en: 'Jeep Tours', ru: 'Джип-туры', kg: 'Джип турлары' },
    cultural: { en: 'Cultural Tours', ru: 'Культурные туры', kg: 'Маданий турлар' },
    photography: { en: 'Photography Tours', ru: 'Фототуры', kg: 'Фото турлар' },
    camping: { en: 'Camping', ru: 'Кемпинг', kg: 'Кемпинг' },
  },
  destinations: {
    issykKul: { en: 'Issyk-Kul Lake', ru: 'Озеро Иссык-Куль', kg: 'Ысык-Көл' },
    sonKul: { en: 'Son-Kul', ru: 'Сон-Куль', kg: 'Сон-Көл' },
    alaArcha: { en: 'Ala-Archa', ru: 'Ала-Арча', kg: 'Ала-Арча' },
    jetiOguz: { en: 'Jeti-Oguz', ru: 'Джеты-Огуз', kg: 'Жеты-Өгүз' },
    karakol: { en: 'Karakol', ru: 'Каракол', kg: 'Каракол' },
  },
  tours: {
    items: { ...tourItems, ...tourItemsPart2 },
  },
};

const fullData = { ...base, ...sections };

['ru', 'kg'].forEach((lang) => {
  const out = pick(fullData, lang);
  const filePath = join(dir, `${lang}.json`);
  writeFileSync(filePath, JSON.stringify(out, null, 2), 'utf8');
  console.log(`Wrote ${filePath} (${Object.keys(out.tours.items).length} tours)`);
});
