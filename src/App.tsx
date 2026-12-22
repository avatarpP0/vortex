import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import CartDrawer from './components/CartDrawer';
import CatalogSection from './components/CatalogSection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import QuickViewModal from './components/QuickViewModal';
import { HERO_PRODUCT_ID, PRODUCTS } from './data/products';
import { getLocalizedProduct, UI_TEXT } from './i18n';
import {
  CartItem,
  Currency,
  FilterCategory,
  Language,
  Product,
  SortOption,
} from './types';

const CART_STORAGE_KEY = 'vortex_cart_v1';
const LANG_STORAGE_KEY = 'vortex_lang_v1';
const WISHLIST_STORAGE_KEY = 'vortex_wishlist_v1';
const CURRENCY_STORAGE_KEY = 'vortex_currency_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function loadInitialCurrency(): Currency {
  try {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (saved === 'USD' || saved === 'EGP' || saved === 'SAR' || saved === 'EUR') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'USD';
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [currency, setCurrency] = useState<Currency>(loadInitialCurrency);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState<string[]>(loadInitialWishlist);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<{ message: string; showBagAction?: boolean } | null>(null);

  const featuredProduct =
    PRODUCTS.find((p) => p.id === HERO_PRODUCT_ID) ?? PRODUCTS[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = UI_TEXT[lang].pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleToggleWishlist = (product: Product) => {
    const localized = getLocalizedProduct(product, lang);
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      setToast({
        message: exists
          ? UI_TEXT[lang].catalog.removedSavedToast(localized.name)
          : UI_TEXT[lang].catalog.savedToast(localized.name),
      });
      return exists
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id];
    });
  };

  const handleAddToCart = (
    product: Product,
    size: string,
    colorway: string,
    quantity = 1,
    openDrawer = true
  ) => {
    const key = `${product.id}__${size}__${colorway}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          size,
          colorway,
          quantity,
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      const localized = getLocalizedProduct(product, lang);
      setToast({
        message: UI_TEXT[lang].catalog.addedToast(
          localized.name,
          localized.getSizeLabel(size)
        ),
        showBagAction: true,
      });
    }
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize =
      product.sizes.length >= 4
        ? product.sizes[Math.floor(product.sizes.length / 2)]
        : product.sizes[0];
    const defaultColorway = product.colorways[0].name;
    handleAddToCart(product, defaultSize, defaultColorway, 1, false);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5] flex flex-col">
      <Navbar
        lang={lang}
        cartCount={cartCount}
        activeCategory={activeCategory}
        onToggleLanguage={handleToggleLanguage}
        onSelectCategory={setActiveCategory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero
          lang={lang}
          currency={currency}
          featuredProduct={featuredProduct}
          onQuickView={setQuickViewProduct}
        />

        <CatalogSection
          lang={lang}
          currency={currency}
          products={PRODUCTS}
          activeCategory={activeCategory}
          sortBy={sortBy}
          searchQuery={searchQuery}
          wishlist={wishlist}
          onCategoryChange={setActiveCategory}
          onSortChange={setSortBy}
          onSearchChange={setSearchQuery}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onQuickAdd={handleQuickAdd}
        />

        <CraftsmanshipSection lang={lang} />
      </main>

      <Footer
        lang={lang}
        currency={currency}
        onCurrencyChange={setCurrency}
        onSelectCategory={setActiveCategory}
      />

      <QuickViewModal
        lang={lang}
        currency={currency}
        product={quickViewProduct}
        isSaved={
          quickViewProduct ? wishlist.includes(quickViewProduct.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, size, colorway, qty) =>
          handleAddToCart(product, size, colorway, qty, true)
        }
      />

      <CartDrawer
        lang={lang}
        currency={currency}
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Restrained Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 end-6 z-40 flex items-center gap-3 px-4 py-3 bg-[#18181B] border border-zinc-700 text-sm text-[#F4F4F5] shadow-xl animate-vortex-toast"
        >
          <Check className="w-4 h-4 text-[#E11D48] stroke-[2.25] shrink-0" />
          <span>{toast.message}</span>
          {toast.showBagAction && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setIsCartOpen(true);
              }}
              className="ms-2 text-xs font-semibold text-white underline underline-offset-4 hover:text-[#E11D48] transition-colors cursor-pointer"
            >
              {UI_TEXT[lang].catalog.viewBag}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
