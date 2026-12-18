import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { getProducts } from '../api/productsApi';

const CART_KEY = 'kr5_cart_v1';
const FAVORITES_KEY = 'kr5_favorites_v1';
const PROMO_KEY = 'kr5_promo_v1';
const THEME_KEY = 'kr5_theme_v1';

const PROMOS = {
  LARP10: 0.1,
  HOODIE15: 0.15,
};

const ShopContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* localStorage может быть недоступен */
  }
}

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [cartMap, setCartMap] = useState(() => {
    const saved = readStorage(CART_KEY, {});
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = readStorage(FAVORITES_KEY, []);
    return Array.isArray(saved) ? saved.map(Number).filter(Number.isInteger) : [];
  });

  const [promoCode, setPromoCode] = useState(() => {
    const saved = readStorage(PROMO_KEY, '');
    return typeof saved === 'string' && PROMOS[saved] ? saved : '';
  });

  const [theme, setTheme] = useState(() => {
    const saved = readStorage(THEME_KEY, 'light');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [toast, setToast] = useState({ message: '', type: 'success', visible: false });
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, type = 'success') => {
    window.clearTimeout(toastTimerRef.current);
    setToast({ message, type, visible: true });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(toastTimerRef.current);
  }, []);

  const reloadProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки товаров');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reloadProducts();
  }, [reloadProducts]);

  useEffect(() => {
    writeStorage(CART_KEY, cartMap);
  }, [cartMap]);

  useEffect(() => {
    writeStorage(FAVORITES_KEY, favorites);
  }, [favorites]);

  useEffect(() => {
    writeStorage(PROMO_KEY, promoCode);
  }, [promoCode]);

  useEffect(() => {
    writeStorage(THEME_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addToCart = useCallback(
    (productId, qty = 1) => {
      const product = products.find((item) => item.id === Number(productId));
      if (!product || !product.isAvailable) {
        showToast('Товар недоступен для добавления', 'error');
        return false;
      }

      const amount = Number(qty) > 0 ? Number(qty) : 1;
      setCartMap((prev) => ({
        ...prev,
        [product.id]: Math.min(99, (prev[product.id] || 0) + amount),
      }));
      showToast('Товар добавлен в корзину');
      return true;
    },
    [products, showToast]
  );

  const updateCartQty = useCallback((productId, qty) => {
    const id = Number(productId);
    const nextQty = Number(qty);
    setCartMap((prev) => {
      const copy = { ...prev };
      if (!Number.isFinite(nextQty) || nextQty <= 0) {
        delete copy[id];
      } else {
        copy[id] = Math.min(99, Math.floor(nextQty));
      }
      return copy;
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    const id = Number(productId);
    setCartMap((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartMap({});
    showToast('Корзина очищена');
  }, [showToast]);

  const toggleFavorite = useCallback(
    (productId) => {
      const id = Number(productId);
      let active = false;

      setFavorites((prev) => {
        if (prev.includes(id)) {
          active = false;
          return prev.filter((item) => item !== id);
        }
        active = true;
        return [...prev, id];
      });

      showToast(active ? 'Добавлено в избранное' : 'Убрано из избранного');
    },
    [showToast]
  );

  const applyPromo = useCallback(
    (code) => {
      const normalized = String(code || '').trim().toUpperCase();
      if (!normalized || !PROMOS[normalized]) {
        showToast('Промокод не найден', 'error');
        return false;
      }
      setPromoCode(normalized);
      showToast(`Промокод ${normalized} применён`);
      return true;
    },
    [showToast]
  );

  const removePromo = useCallback(() => {
    setPromoCode('');
    showToast('Промокод удалён');
  }, [showToast]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const cartItems = useMemo(() => {
    const items = [];
    Object.keys(cartMap).forEach((key) => {
      const id = Number(key);
      const product = products.find((item) => item.id === id);
      const qty = Number(cartMap[key]);
      if (product && qty > 0) {
        items.push({ product, qty, lineTotal: product.price * qty });
      }
    });
    return items;
  }, [cartMap, products]);

  const cartTotals = useMemo(() => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.qty,
      0
    );
    const discountRate = PROMOS[promoCode] || 0;
    const discount = Math.round(subtotal * discountRate);
    const afterDiscount = subtotal - discount;
    const delivery = afterDiscount === 0 ? 0 : afterDiscount >= 15000 ? 0 : 500;
    const total = afterDiscount + delivery;
    const count = cartItems.reduce((sum, item) => sum + item.qty, 0);

    return { subtotal, discountRate, discount, delivery, total, count };
  }, [cartItems, promoCode]);

  const cartCount = useMemo(
    () =>
      Object.values(cartMap).reduce(
        (sum, qty) => sum + (Number(qty) > 0 ? Number(qty) : 0),
        0
      ),
    [cartMap]
  );

  const value = {
    products,
    loading,
    error,
    reloadProducts,
    cartMap,
    cartItems,
    cartTotals,
    cartCount,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    favorites,
    toggleFavorite,
    promoCode,
    applyPromo,
    removePromo,
    theme,
    toggleTheme,
    toast,
    showToast,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop должен использоваться внутри ShopProvider');
  }
  return context;
}