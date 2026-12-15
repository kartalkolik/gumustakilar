import {Heart, Search, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  CATEGORY_FILTERS,
  COLLECTION_TABS,
  formatPrice,
} from '../data/products';
import {getLocalizedProduct, TRANSLATIONS} from '../i18n/translations';
import {
  CategoryId,
  CollectionId,
  CurrencyCode,
  LanguageCode,
  MetalFinish,
  Product,
} from '../types/jewelry';
import {ProductVisual} from './ProductVisual';

interface CatalogSectionProps {
  products: Product[];
  selectedCollection: CollectionId;
  selectedCategory: CategoryId;
  currency: CurrencyCode;
  language: LanguageCode;
  wishlistIds: string[];
  onSelectCollection: (id: CollectionId) => void;
  onSelectCategory: (id: CategoryId) => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product, finish: MetalFinish) => void;
  onQuickAdd: (product: Product, finish: MetalFinish) => void;
}

export function CatalogSection({
  products,
  selectedCollection,
  selectedCategory,
  currency,
  language,
  wishlistIds,
  onSelectCollection,
  onSelectCategory,
  onChangeCurrency,
  onToggleWishlist,
  onOpenProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [cardFinishes, setCardFinishes] = useState<Record<string, MetalFinish>>({});
  const t = TRANSLATIONS[language].catalog;

  const localizedProducts = useMemo(
    () => products.map((p) => getLocalizedProduct(p, language)),
    [products, language],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return localizedProducts.filter((p) => {
      if (selectedCollection !== 'all' && p.collection !== selectedCollection) {
        return false;
      }
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      if (query) {
        const haystack =
          `${p.name} ${p.collectionLabel} ${p.categoryLabel} ${p.shortNote}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });
  }, [localizedProducts, selectedCollection, selectedCategory, searchQuery]);

  const getFinish = (id: string): MetalFinish => cardFinishes[id] ?? 'silver';

  const setFinish = (id: string, finish: MetalFinish) => {
    setCardFinishes((prev) => ({...prev, [id]: finish}));
  };

  const resetFilters = () => {
    onSelectCollection('all');
    onSelectCategory('all');
    setSearchQuery('');
  };

  return (
    <section
      id="katalog"
      className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase">
            {t.kicker}
          </p>
          <h2 className="font-serif text-3xl font-normal text-[var(--text-primary)] md:text-4xl [text-wrap:balance]">
            {t.heading}
          </h2>
        </div>

        {/* Search + Currency */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAria}
              className="w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2.5 pr-8 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--text-primary)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.clearSearch}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={t.currencyAria}
            className="flex items-center border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
          >
            {(['TRY', 'USD', 'EUR'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`px-3 py-2 text-xs font-medium tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  currency === code
                    ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label={t.kicker}
          className="flex flex-wrap items-center gap-2"
        >
          {COLLECTION_TABS.map((tab) => {
            const active = selectedCollection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCollection(tab.id)}
                className={`px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                    : 'border border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.collections[tab.id]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          {CATEGORY_FILTERS.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`border-b pb-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[var(--text-primary)] font-medium text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.categories[cat.id]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-16 border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-6 py-16 text-center">
          <p className="font-serif text-2xl text-[var(--text-primary)]">{t.emptyTitle}</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{t.emptyBody}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 bg-[var(--accent-bg)] px-6 py-2.5 text-xs font-medium tracking-[0.12em] text-[var(--accent-fg)] uppercase transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            {t.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const finish = getFinish(product.id);
            const activePrice =
              finish === 'silver' ? product.priceTrySilver : product.priceTryVermeil;
            const isWishlisted = wishlistIds.includes(product.id);

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product, finish)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
                    >
                      <ProductVisual
                        name={product.name}
                        image={product.image}
                        illustration={product.illustration}
                        finish={finish}
                        className="aspect-[4/3] w-full"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={`${product.name} ${
                        isWishlisted ? t.wishlistRemove : t.wishlistAdd
                      }`}
                      className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center bg-[var(--bg-canvas)]/90 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isWishlisted ? 'fill-[var(--text-primary)]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Metadata */}
                  <div className="mt-4 flex items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
                    <span className="tracking-[0.1em] uppercase">
                      {product.collectionLabel} · {product.categoryLabel}
                    </span>
                    {product.tag && (
                      <span className="tracking-[0.06em] text-[var(--text-primary)]/80">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProduct(product, finish)}
                    className="mt-1.5 block text-left font-serif text-xl font-medium text-[var(--text-primary)] hover:underline cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <p className="mt-1 text-sm text-[var(--text-secondary)] line-clamp-1">
                    {product.shortNote}
                  </p>
                </div>

                {/* Finish Toggle + Price + Quick Add */}
                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex items-center gap-3">
                    <div
                      role="group"
                      aria-label={`${product.name} finish`}
                      className="flex items-center gap-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => setFinish(product.id, 'silver')}
                        title={t.silverTitle}
                        aria-label={t.silverTitle}
                        aria-pressed={finish === 'silver'}
                        className={`h-5 w-5 rounded-full border transition-transform cursor-pointer ${
                          finish === 'silver'
                            ? 'scale-110 border-[var(--text-primary)] ring-1 ring-[var(--text-primary)] ring-offset-2 ring-offset-[var(--bg-canvas)]'
                            : 'border-[var(--border-strong)]'
                        }`}
                        style={{
                          background:
                            'linear-gradient(135deg, #F3F3F1 0%, #BDBBB6 100%)',
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setFinish(product.id, 'vermeil')}
                        title={t.vermeilTitle}
                        aria-label={t.vermeilTitle}
                        aria-pressed={finish === 'vermeil'}
                        className={`h-5 w-5 rounded-full border transition-transform cursor-pointer ${
                          finish === 'vermeil'
                            ? 'scale-110 border-[var(--text-primary)] ring-1 ring-[var(--text-primary)] ring-offset-2 ring-offset-[var(--bg-canvas)]'
                            : 'border-[var(--border-strong)]'
                        }`}
                        style={{
                          background:
                            'linear-gradient(135deg, #F1DFB2 0%, #B38B45 100%)',
                        }}
                      />
                    </div>
                    <span className="text-[15px] font-medium text-[var(--text-primary)] tabular-nums">
                      {formatPrice(activePrice, currency)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuickAdd(product, finish)}
                    className="border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium tracking-[0.08em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.addToBag}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
