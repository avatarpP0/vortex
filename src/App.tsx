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
import { CartItem, FilterCategory, Language, Product, SortOption } from './types';

const CART_STORAGE_KEY = 'vortex_cart_v1';
const LANG_STORAGE_KEY = 'vortex_lang_v1';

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

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const featuredProduct =
    PRODUCTS.find((p) => p.id === HERO_PRODUCT_ID) ?? PRODUCTS[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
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
      setToastMessage(
        UI_TEXT[lang].catalog.addedToast(
          localized.name,
          localized.getSizeLabel(size)
        )
      );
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
          featuredProduct={featuredProduct}
          onQuickView={setQuickViewProduct}
        />

        <CatalogSection
          lang={lang}
          products={PRODUCTS}
          activeCategory={activeCategory}
          sortBy={sortBy}
          onCategoryChange={setActiveCategory}
          onSortChange={setSortBy}
          onQuickView={setQuickViewProduct}
          onQuickAdd={handleQuickAdd}
        />

        <CraftsmanshipSection lang={lang} />
      </main>

      <Footer lang={lang} onSelectCategory={setActiveCategory} />

      <QuickViewModal
        lang={lang}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, size, colorway, qty) =>
          handleAddToCart(product, size, colorway, qty, true)
        }
      />

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Quick-Add Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 end-6 z-40 flex items-center gap-3 px-4 py-3 bg-[#18181B] border border-zinc-700 text-sm text-[#F4F4F5] shadow-xl animate-vortex-toast"
        >
          <Check className="w-4 h-4 text-[#E11D48] stroke-[2.25] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ms-2 text-xs font-semibold text-white underline underline-offset-4 hover:text-[#E11D48] transition-colors cursor-pointer"
          >
            {UI_TEXT[lang].catalog.viewBag}
          </button>
        </div>
      )}
    </div>
  );
}
