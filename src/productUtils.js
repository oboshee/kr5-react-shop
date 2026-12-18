export const CATEGORIES = [
  { value: 'hoodies', label: 'Худи и свитшоты' },
  { value: 'jeans', label: 'Джинсы' },
  { value: 'tees', label: 'Футболки' },
  { value: 'shoes', label: 'Обувь' },
];

export function formatPrice(value) {
  return `${new Intl.NumberFormat('ru-RU').format(Number(value) || 0)} ₽`;
}

export function assetUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${String(path).replace(/^\/+/, '')}`;
}

export function getCategoryLabel(category) {
  const found = CATEGORIES.find((item) => item.value === category);
  return found ? found.label : category;
}

export function filterAndSortProducts(products, options = {}) {
  const {
    search = '',
    category = 'all',
    sort = 'default',
    availableOnly = false,
    favoritesOnly = false,
    favorites = [],
  } = options;

  const query = search.trim().toLowerCase();
  const favoriteSet = new Set(favorites.map(Number));

  const filtered = products.filter((product) => {
    if (query && !product.title.toLowerCase().includes(query)) return false;
    if (category !== 'all' && product.category !== category) return false;
    if (availableOnly && !product.isAvailable) return false;
    if (favoritesOnly && !favoriteSet.has(product.id)) return false;
    return true;
  });

  const sorted = [...filtered];

  if (sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sort === 'title-asc') {
    sorted.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  } else if (sort === 'title-desc') {
    sorted.sort((a, b) => b.title.localeCompare(a.title, 'ru'));
  }

  return sorted;
}