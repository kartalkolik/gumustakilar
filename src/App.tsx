import {useEffect, useState} from 'react';
import {AtelierSection} from './components/AtelierSection';
import {CartDrawer} from './components/CartDrawer';
import {CatalogSection} from './components/CatalogSection';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ProductDetailModal} from './components/ProductDetailModal';
import {PublishGuideModal} from './components/PublishGuideModal';
import {ThemeLanguageControls} from './components/ThemeLanguageControls';
import {PRODUCTS} from './data/products';
import {getLocalizedProduct, TRANSLATIONS} from './i18n/translations';
import {
  CartItem,
  CategoryId,
  CollectionId,
  CurrencyCode,
  LanguageCode,
  MetalFinish,
  OrderRecord,
  Product,
  ThemeId,
} from './types/jewelry';

const STORAGE_KEYS = {
  cart: 'gumustakilar_cart_v1',
  wishlist: 'gumustakilar_wishlist_v1',
  currency: 'gumustakilar_currency_v1',
  lastOrder: 'gumustakilar_last_order_v1',
  theme: 'gumustakilar_theme_v1',
  language: 'gumustakilar_lang_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCollection, setSelectedCollection] = useState<CollectionId>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [theme, setTheme] = useState<ThemeId>(() =>
    readStorage<ThemeId>(STORAGE_KEYS.theme, 'alabaster'),
  );
  const [language, setLanguage] = useState<LanguageCode>(() =>
    readStorage<LanguageCode>(STORAGE_KEYS.language, 'tr'),
  );
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    readStorage<CurrencyCode>(STORAGE_KEYS.currency, 'TRY'),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, []),
  );
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() =>
    readStorage<OrderRecord | null>(STORAGE_KEYS.lastOrder, null),
  );

  const [activeProduct, setActiveProduct] = useState<{
    product: Product;
    finish: MetalFinish;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPublishGuideOpen, setIsPublishGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(language));
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
    } catch {
      // Ignore storage quota errors
    }
  }, [currency]);

  useEffect(() => {
    try {
      if (lastOrder) {
        window.localStorage.setItem(STORAGE_KEYS.lastOrder, JSON.stringify(lastOrder));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.lastOrder);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [lastOrder]);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  };

  const handleAddToCart = (product: Product, finish: MetalFinish, size?: string) => {
    const localized = getLocalizedProduct(product, language);
    const resolvedSize = size || localized.sizes[0] || 'Standart';
    const key = `${localized.id}__${finish}__${resolvedSize}`;
    const unitPriceTry =
      finish === 'silver' ? localized.priceTrySilver : localized.priceTryVermeil;

    setLastOrder(null);
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? {...item, quantity: item.quantity + 1} : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: localized.id,
          name: localized.name,
          categoryLabel: localized.categoryLabel,
          finish,
          size: resolvedSize,
          unitPriceTry,
          quantity: 1,
          image: localized.image,
          illustration: localized.illustration,
        },
      ];
    });
    showToast(t.toastAdded(localized.name));
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? {...item, quantity: item.quantity + delta} : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const handlePlaceOrder = (
    orderInput: Omit<OrderRecord, 'orderNumber' | 'createdAt'>,
  ) => {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const newOrder: OrderRecord = {
      ...orderInput,
      orderNumber: `GT-${randomDigits}`,
      createdAt: new Date().toISOString(),
    };
    setLastOrder(newOrder);
    setCart([]);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <Header
        cartCount={totalItems}
        language={language}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          setSelectedCollection('all');
        }}
      />

      <main>
        <Hero
          theme={theme}
          language={language}
          onChangeTheme={setTheme}
          onChangeLanguage={setLanguage}
          onExploreCatalog={scrollToCatalog}
        />

        <CatalogSection
          products={PRODUCTS}
          selectedCollection={selectedCollection}
          selectedCategory={selectedCategory}
          currency={currency}
          language={language}
          wishlistIds={wishlistIds}
          onSelectCollection={setSelectedCollection}
          onSelectCategory={setSelectedCategory}
          onChangeCurrency={setCurrency}
          onToggleWishlist={handleToggleWishlist}
          onOpenProduct={(product, finish) => setActiveProduct({product, finish})}
          onQuickAdd={(product, finish) => handleAddToCart(product, finish)}
        />

        <AtelierSection language={language} />
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] transition-colors duration-200">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-14 md:grid-cols-12 md:px-12">
          <div className="md:col-span-5 space-y-4">
            <p className="font-serif text-xl tracking-[0.16em] text-[var(--text-primary)] uppercase">
              {t.brandName}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.footer.summary}
            </p>
            <div className="pt-2">
              <ThemeLanguageControls
                theme={theme}
                language={language}
                onChangeTheme={setTheme}
                onChangeLanguage={setLanguage}
                compact
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              {t.footer.collectionsTitle}
            </p>
            <ul className="space-y-1.5 text-[var(--text-primary)]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCollection('boucle');
                    setSelectedCategory('all');
                    scrollToCatalog();
                  }}
                  className="hover:underline cursor-pointer"
                >
                  Boucle & Node
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCollection('naked-crystals');
                    setSelectedCategory('all');
                    scrollToCatalog();
                  }}
                  className="hover:underline cursor-pointer"
                >
                  Naked Crystals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCollection('ripped-chain');
                    setSelectedCategory('all');
                    scrollToCatalog();
                  }}
                  className="hover:underline cursor-pointer"
                >
                  Ripped-Chain
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCollection('perlum');
                    setSelectedCategory('all');
                    scrollToCatalog();
                  }}
                  className="hover:underline cursor-pointer"
                >
                  Perlum
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              {t.footer.serviceTitle}
            </p>
            <p className="text-[var(--text-secondary)]">
              {t.footer.supportLine}{' '}
              <span className="text-[var(--text-primary)]">destek@gumustakilar.com</span>
            </p>
            <p className="text-xs text-[var(--text-secondary)]">{t.footer.shippingNote}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsPublishGuideOpen(true)}
                className="border border-[var(--border-strong)] px-4 py-2 text-xs font-medium tracking-[0.08em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] cursor-pointer"
              >
                {t.footer.publishGuideBtn}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] px-6 py-5 text-xs text-[var(--text-secondary)] md:px-12">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 sm:flex-row">
            <span>
              © {new Date().getFullYear()} {t.footer.copyrightSuffix}
            </span>
            <span>{t.footer.craftTag}</span>
          </div>
        </div>
      </footer>

      <ProductDetailModal
        product={activeProduct?.product ?? null}
        initialFinish={activeProduct?.finish ?? 'silver'}
        currency={currency}
        language={language}
        isWishlisted={
          activeProduct ? wishlistIds.includes(activeProduct.product.id) : false
        }
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        currency={currency}
        language={language}
        lastOrder={lastOrder}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onClearReceipt={() => setLastOrder(null)}
      />

      <PublishGuideModal
        isOpen={isPublishGuideOpen}
        language={language}
        onClose={() => setIsPublishGuideOpen(false)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-40 border border-[var(--border-subtle)] bg-[var(--accent-bg)] px-5 py-3 text-xs tracking-[0.08em] text-[var(--accent-fg)] uppercase shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
