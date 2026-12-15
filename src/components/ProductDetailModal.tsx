import {Heart, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {formatPrice} from '../data/products';
import {getLocalizedProduct, TRANSLATIONS} from '../i18n/translations';
import {CurrencyCode, LanguageCode, MetalFinish, Product} from '../types/jewelry';
import {ProductVisual} from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  initialFinish: MetalFinish;
  currency: CurrencyCode;
  language: LanguageCode;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, finish: MetalFinish, size: string) => void;
}

export function ProductDetailModal({
  product,
  initialFinish,
  currency,
  language,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductDetailModalProps) {
  const [finish, setFinish] = useState<MetalFinish>(initialFinish);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const t = TRANSLATIONS[language].pdp;
  const catalogT = TRANSLATIONS[language].catalog;

  const localized = product ? getLocalizedProduct(product, language) : null;

  useEffect(() => {
    if (localized) {
      setFinish(initialFinish);
      setSelectedSize(localized.sizes[0] ?? 'Standart');
    }
  }, [product, initialFinish, language]);

  useEffect(() => {
    if (!localized) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [localized, onClose]);

  if (!localized) return null;

  const activePrice =
    finish === 'silver' ? localized.priceTrySilver : localized.priceTryVermeil;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={localized.name}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)] md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeAria}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Image */}
        <div className="bg-[var(--bg-surface)] md:col-span-6">
          <ProductVisual
            name={localized.name}
            image={localized.image}
            illustration={localized.illustration}
            finish={finish}
            className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[460px]"
          />
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-10">
          <div>
            <p className="text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              {localized.collectionLabel} · {localized.categoryLabel}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-[var(--text-primary)]">
              {localized.name}
            </h2>
            <p className="mt-3 text-xl font-medium text-[var(--text-primary)] tabular-nums">
              {formatPrice(activePrice, currency)}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {localized.description}
            </p>

            {/* Finish Selector */}
            <div className="mt-6">
              <span className="block text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                {t.finishLabel}
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setFinish('silver')}
                  className={`border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                    finish === 'silver'
                      ? 'border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="block font-medium">{t.silverName}</span>
                  <span className="mt-0.5 block opacity-75">{t.silverDesc}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFinish('vermeil')}
                  className={`border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                    finish === 'vermeil'
                      ? 'border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="block font-medium">{t.vermeilName}</span>
                  <span className="mt-0.5 block opacity-75">{t.vermeilDesc}</span>
                </button>
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <span className="block text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                {t.sizeLabel}
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {localized.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`border px-3.5 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedSize === size
                        ? 'border-[var(--text-primary)] bg-[var(--bg-surface)] font-medium text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Technical Specs */}
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-5 text-xs">
              <div>
                <dt className="text-[var(--text-secondary)] uppercase tracking-wider">
                  {t.weightLabel}
                </dt>
                <dd className="mt-1 font-medium text-[var(--text-primary)] tabular-nums">
                  {localized.weightGrams}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-secondary)] uppercase tracking-wider">
                  {t.dimensionsLabel}
                </dt>
                <dd className="mt-1 font-medium text-[var(--text-primary)] tabular-nums">
                  {localized.dimensions}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => {
                onAddToCart(localized, finish, selectedSize || localized.sizes[0]);
                onClose();
              }}
              className="flex-1 bg-[var(--accent-bg)] px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-[var(--accent-fg)] uppercase transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              {t.addToCartPrefix} — {formatPrice(activePrice, currency)}
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(localized.id)}
              aria-label={`${localized.name} ${
                isWishlisted ? catalogT.wishlistRemove : catalogT.wishlistAdd
              }`}
              className="flex h-[46px] w-[46px] items-center justify-center border border-[var(--border-strong)] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] cursor-pointer"
            >
              <Heart
                className={`h-4 w-4 ${isWishlisted ? 'fill-[var(--text-primary)]' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
