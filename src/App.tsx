import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { LightingCalculator } from './components/LightingCalculator';
import { OrderTracking } from './components/OrderTracking';
import { WishlistModal } from './components/WishlistModal';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

import { MessageCircle } from 'lucide-react';
import { Product, CartItem, Order, Review, ViewMode, FilterState, PackOption, StoreSettings } from './types';
import {
  INITIAL_REVIEWS,
  loadProductsFromBrowser,
  saveProductsToBrowser,
  resetBrowserProducts,
} from './data/products';
import {
  loadStoreSettingsFromBrowser,
  saveStoreSettingsToBrowser,
  resetBrowserStoreSettings,
} from './data/config';
import { AdminDashboard } from './components/AdminDashboard';

function checkIsAdminPath(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  const params = new URLSearchParams(window.location.search);
  return (
    path === '/admin' ||
    hash === 'admin' ||
    params.has('admin') ||
    params.get('page') === 'admin'
  );
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(checkIsAdminPath);
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [currentView, setCurrentView] = useState<ViewMode>('home');

  // Live products state (synced with browser localStorage for instant preview)
  const [{ products, hasLocalEdits }, setProductsState] = useState<{
    products: Product[];
    hasLocalEdits: boolean;
  }>(() => loadProductsFromBrowser());

  // Only non-hidden products are shown to customers on the storefront
  const visibleProducts = React.useMemo(
    () => products.filter((p) => !p.hidden),
    [products]
  );

  // Live store settings state (texts, shipping, promo bar, policies)
  const [{ settings, hasLocalSettingsEdits }, setSettingsState] = useState<{
    settings: StoreSettings;
    hasLocalSettingsEdits: boolean;
  }>(() => loadStoreSettingsFromBrowser());

  // Persistence helpers
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('sukoon_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('sukoon_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('sukoon_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      localStorage.removeItem('sukoon_reviews');
      const saved = localStorage.getItem('sukoon_reviews_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Filter State
  const [filterState, setFilterState] = useState<FilterState>({
    category: 'ثريات ونجف',
    subcategory: '',
    color: 'all',
    search: '',
    sortBy: 'featured',
    maxPrice: 1500,
  });

  // Modals & Drawers
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Sync lang direction
  useEffect(() => {
    document.documentElement.lang = isAdminRoute ? 'ar' : lang;
    document.documentElement.dir = isAdminRoute ? 'rtl' : lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang, isAdminRoute]);

  // Listen to browser navigation (Back / Forward / Hash) and secret shortcut Ctrl+Shift+A
  useEffect(() => {
    const onRouteChange = () => {
      setIsAdminRoute(checkIsAdminPath());
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        window.history.pushState({}, '', '/admin');
        setIsAdminRoute(true);
      }
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Sync localStorage
  useEffect(() => {
    try {
      localStorage.setItem('sukoon_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('sukoon_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('sukoon_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('sukoon_reviews_v2', JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  // Cart actions
  const handleAddToCart = (product: Product, quantity = 1, selectedPack?: PackOption) => {
    const resolvedPack =
      selectedPack ??
      (product.packOptions && product.packOptions.length > 0 ? product.packOptions[0] : undefined);

    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          (item.selectedPack?.qty ?? undefined) === (resolvedPack?.qty ?? undefined)
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id &&
          (item.selectedPack?.qty ?? undefined) === (resolvedPack?.qty ?? undefined)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, selectedPack: resolvedPack }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number, packQty?: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && (item.selectedPack?.qty ?? undefined) === packQty) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveFromCart = (productId: string, packQty?: number) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && (item.selectedPack?.qty ?? undefined) === packQty)
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist actions
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleAddAllWishlistToCart = () => {
    wishlist.forEach((product) => {
      handleAddToCart(product, 1);
    });
  };

  const isWishlisted = (id: string) => wishlist.some((p) => p.id === id);

  // Review submission
  const handleAddReview = (newRev: Omit<Review, 'id' | 'date'>) => {
    const rev: Review = {
      ...newRev,
      id: `rev-${Date.now()}`,
      date: lang === 'ar' ? 'اليوم' : 'Today',
    };
    setReviews((prev) => [rev, ...prev]);
  };

  // Order submission
  const handleOrderSuccess = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  // Navigation handlers
  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterMatchingFromCalculator = (category: string) => {
    setFilterState((prev) => ({
      ...prev,
      category,
      subcategory: '',
      search: '',
    }));
    setCurrentView('catalog');
    setTimeout(() => {
      const catalogEl = document.getElementById('catalog-section');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSelectCategoryFromHero = (category: string) => {
    setFilterState((prev) => ({
      ...prev,
      category,
      subcategory: '',
      color: 'all',
      search: '',
    }));
    if (currentView !== 'home') {
      setCurrentView('home');
    }
    setTimeout(() => {
      const catalogEl = document.getElementById('catalog-section');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleSearchClick = () => {
    setCurrentView('catalog');
    setTimeout(() => {
      const input = document.querySelector('input[type="text"]') as HTMLInputElement;
      if (input) {
        input.focus();
      }
    }, 150);
  };

  // Computations for Cart totals
  const cartSubtotal = Number(
    cart
      .reduce(
        (sum, item) =>
          sum + (item.selectedPack ? item.selectedPack.price : item.product.price) * item.quantity,
        0
      )
      .toFixed(2)
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const shipping =
    cart.length === 0 ||
    settings.freeShippingThreshold === 0 ||
    cartSubtotal >= settings.freeShippingThreshold
      ? 0
      : settings.shippingFee;
  const cartGrandTotal = Number(Math.max(0, cartSubtotal + shipping).toFixed(2));

  // Admin product actions
  const handleUpdateProducts = (updated: Product[]) => {
    const saved = saveProductsToBrowser(updated);
    setProductsState({ products: saved, hasLocalEdits: true });
  };

  const handleResetProducts = () => {
    const original = resetBrowserProducts();
    setProductsState({ products: original, hasLocalEdits: false });
  };

  // Admin store settings actions
  const handleUpdateSettings = (updated: StoreSettings) => {
    const saved = saveStoreSettingsToBrowser(updated);
    setSettingsState({ settings: saved, hasLocalSettingsEdits: true });
  };

  const handleResetSettings = () => {
    const original = resetBrowserStoreSettings();
    setSettingsState({ settings: original, hasLocalSettingsEdits: false });
  };

  const handleEnterAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitAdmin = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdminRoute) {
    return (
      <AdminDashboard
        products={products}
        hasLocalEdits={hasLocalEdits}
        onUpdateProducts={handleUpdateProducts}
        onResetProducts={handleResetProducts}
        settings={settings}
        hasLocalSettingsEdits={hasLocalSettingsEdits}
        onUpdateSettings={handleUpdateSettings}
        onResetSettings={handleResetSettings}
        onExitAdmin={handleExitAdmin}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0d10] text-[#f4f2ed] selection:bg-[#c9a86a] selection:text-black">
      {/* Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        cartTotal={cartGrandTotal}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onSearchClick={handleSearchClick}
        lang={lang}
        onToggleLang={() => setLang(lang === 'ar' ? 'en' : 'ar')}
        settings={settings}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              products={visibleProducts}
              onSelectCategory={handleSelectCategoryFromHero}
              onExploreCatalog={() => {
                const el = document.getElementById('catalog-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else setCurrentView('catalog');
              }}
              onOpenCalculator={() => setCurrentView('calculator')}
              lang={lang}
              settings={settings}
            />
            <Catalog
              products={visibleProducts}
              filterState={filterState}
              onFilterChange={(newFilters) => setFilterState((prev) => ({ ...prev, ...newFilters }))}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              isWishlisted={isWishlisted}
              lang={lang}
              settings={settings}
            />
            <LightingCalculator
              onFilterMatching={handleFilterMatchingFromCalculator}
              lang={lang}
            />
            <AboutSection
              onExploreCatalog={() => setCurrentView('catalog')}
              lang={lang}
              settings={settings}
            />
          </>
        )}

        {currentView === 'catalog' && (
          <Catalog
            products={visibleProducts}
            filterState={filterState}
            onFilterChange={(newFilters) => setFilterState((prev) => ({ ...prev, ...newFilters }))}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={isWishlisted}
            lang={lang}
            settings={settings}
          />
        )}

        {currentView === 'calculator' && (
          <LightingCalculator
            onFilterMatching={handleFilterMatchingFromCalculator}
            lang={lang}
          />
        )}

        {currentView === 'tracking' && (
          <OrderTracking orders={orders} lang={lang} />
        )}

        {currentView === 'about' && (
          <AboutSection
            onExploreCatalog={() => setCurrentView('catalog')}
            lang={lang}
            settings={settings}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} onOpenAdmin={handleEnterAdmin} lang={lang} settings={settings} />

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, q, pack) => handleAddToCart(p, q, pack)}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedProduct ? isWishlisted(selectedProduct.id) : false}
        reviews={reviews}
        onAddReview={handleAddReview}
        relatedProducts={
          selectedProduct
            ? visibleProducts.filter((p) => p.cat === selectedProduct.cat && p.id !== selectedProduct.id)
            : []
        }
        onSelectRelated={(p) => setSelectedProduct(p)}
        lang={lang}
        settings={settings}
      />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onOpenCheckout={() => setCheckoutOpen(true)}
        lang={lang}
        settings={settings}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cart}
        subtotal={cartSubtotal}
        shipping={shipping}
        grandTotal={cartGrandTotal}
        onOrderSuccess={handleOrderSuccess}
        lang={lang}
        settings={settings}
      />

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={(id) =>
          setWishlist((prev) => prev.filter((p) => p.id !== id))
        }
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onAddAllToCart={handleAddAllWishlistToCart}
        lang={lang}
      />

      {/* Floating WhatsApp Quick Action */}
      <a
        href={settings.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 end-6 z-40 flex items-center gap-2.5 px-4 py-3 bg-[#25d366] hover:bg-[#20ba59] text-[#0c0d10] font-bold text-xs rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all shadow-[#25d366]/30 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 text-[#0c0d10] fill-current" />
        <span className="hidden sm:inline font-sans">
          {lang === 'ar' ? `واتساب المتجر (${settings.whatsappDisplay})` : `WhatsApp (${settings.whatsappDisplay})`}
        </span>
      </a>
    </div>
  );
}
