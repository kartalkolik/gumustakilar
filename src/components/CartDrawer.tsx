import {Check, Minus, Plus, Trash2, X} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {formatPrice} from '../data/products';
import {TRANSLATIONS} from '../i18n/translations';
import {CartItem, CurrencyCode, LanguageCode, OrderRecord} from '../types/jewelry';
import {ProductVisual} from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  language: LanguageCode;
  lastOrder: OrderRecord | null;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'orderNumber' | 'createdAt'>) => void;
  onClearReceipt: () => void;
}

const FREE_SHIPPING_THRESHOLD_TRY = 2500;
const SHIPPING_FEE_TRY = 140;

export function CartDrawer({
  isOpen,
  items,
  currency,
  language,
  lastOrder,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onClearReceipt,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'receipt'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('İstanbul');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'transfer' | 'card'>('card');

  const t = TRANSLATIONS[language].cart;
  const pdpT = TRANSLATIONS[language].pdp;

  useEffect(() => {
    if (lastOrder) {
      setStep('receipt');
    } else if (step === 'receipt') {
      setStep('bag');
    }
  }, [lastOrder]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotalTry = items.reduce((sum, i) => sum + i.unitPriceTry * i.quantity, 0);
  const shippingTry =
    subtotalTry === 0 || subtotalTry >= FREE_SHIPPING_THRESHOLD_TRY ? 0 : SHIPPING_FEE_TRY;
  const totalTry = subtotalTry + shippingTry;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;
    onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim() || 'İstanbul',
      address: address.trim(),
      paymentMethod,
      items,
      subtotalTry,
      shippingTry,
      totalTry,
    });
    setCustomerName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.ariaLabel}
      className="fixed inset-0 z-50 flex justify-end bg-black/55"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-5">
          <h2 className="font-serif text-2xl font-normal text-[var(--text-primary)]">
            {step === 'bag' && t.titleBag}
            {step === 'checkout' && t.titleCheckout}
            {step === 'receipt' && t.titleReceipt}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="flex h-10 w-10 items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'receipt' && lastOrder ? (
            <div className="space-y-6">
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-[var(--text-primary)] uppercase">
                  <Check className="h-4 w-4" />
                  <span>{t.orderReceived}</span>
                </div>
                <p className="mt-2 font-serif text-2xl text-[var(--text-primary)] tabular-nums">
                  {lastOrder.orderNumber} — {t.preparingPrefix}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {t.receiptGreeting(lastOrder.customerName)}
                </p>
              </div>

              <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">{t.recipient}</span>
                  <span className="text-[var(--text-primary)]">{lastOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">{t.city}</span>
                  <span className="text-[var(--text-primary)]">{lastOrder.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">{t.payment}</span>
                  <span className="text-[var(--text-primary)]">
                    {lastOrder.paymentMethod === 'cod'
                      ? t.form.cod
                      : lastOrder.paymentMethod === 'transfer'
                      ? t.form.transfer
                      : t.form.card}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[var(--border-subtle)] pt-3 font-medium">
                  <span className="text-[var(--text-primary)]">{t.total}</span>
                  <span className="text-[var(--text-primary)] tabular-nums">
                    {formatPrice(lastOrder.totalTry, currency)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClearReceipt();
                  setStep('bag');
                  onClose();
                }}
                className="w-full bg-[var(--accent-bg)] py-3.5 text-xs font-medium tracking-[0.12em] text-[var(--accent-fg)] uppercase hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-2xl text-[var(--text-primary)]">{t.emptyTitle}</p>
              <p className="mt-2 max-w-xs text-sm text-[var(--text-secondary)]">
                {t.emptyBody}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 border border-[var(--text-primary)] px-6 py-3 text-xs font-medium tracking-[0.12em] text-[var(--text-primary)] uppercase hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] cursor-pointer"
              >
                {t.backToCatalog}
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-6">
              <p className="border-b border-[var(--border-subtle)] pb-3 text-xs text-[var(--text-secondary)]">
                {subtotalTry >= FREE_SHIPPING_THRESHOLD_TRY
                  ? t.freeShippingUnlocked
                  : t.freeShippingRemaining(
                      formatPrice(FREE_SHIPPING_THRESHOLD_TRY - subtotalTry, currency),
                    )}
              </p>

              <ul className="divide-y divide-[var(--border-subtle)]">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <ProductVisual
                      name={item.name}
                      image={item.image}
                      illustration={item.illustration}
                      finish={item.finish}
                      compact
                      className="h-20 w-24 shrink-0"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-base font-medium text-[var(--text-primary)]">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {item.finish === 'silver' ? pdpT.silverName : pdpT.vermeilName} ·{' '}
                            {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`${item.name} ${t.removeAria}`}
                          className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-[var(--border-subtle)]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={t.decreaseAria}
                            className="flex h-7 w-7 items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={t.increaseAria}
                            className="flex h-7 w-7 items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-[var(--text-primary)] tabular-nums">
                          {formatPrice(item.unitPriceTry * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label className="block text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                  {t.form.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.form.fullNamePlaceholder}
                  className="mt-1.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                    {t.form.phone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+90 5XX XXX XX XX"
                    className="mt-1.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                    {t.form.city}
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                  {t.form.address}
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.form.addressPlaceholder}
                  className="mt-1.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                  {t.form.paymentMethod}
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                  {(
                    [
                      {id: 'card', label: t.form.card},
                      {id: 'transfer', label: t.form.transfer},
                      {id: 'cod', label: t.form.cod},
                    ] as const
                  ).map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`border py-2.5 transition-colors cursor-pointer ${
                        paymentMethod === method.id
                          ? 'border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && step !== 'receipt' && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{t.subtotal}</span>
                <span className="tabular-nums">{formatPrice(subtotalTry, currency)}</span>
              </div>
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{t.shipping}</span>
                <span className="tabular-nums">
                  {shippingTry === 0 ? t.free : formatPrice(shippingTry, currency)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--border-subtle)] pt-2 font-medium text-[var(--text-primary)]">
                <span>{t.total}</span>
                <span className="tabular-nums">{formatPrice(totalTry, currency)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-5 w-full bg-[var(--accent-bg)] py-3.5 text-xs font-medium tracking-[0.12em] text-[var(--accent-fg)] uppercase transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                {t.checkoutBtn}
              </button>
            ) : (
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="border border-[var(--border-strong)] px-4 py-3.5 text-xs font-medium tracking-[0.1em] text-[var(--text-primary)] uppercase hover:border-[var(--text-primary)] cursor-pointer"
                >
                  {t.backBtn}
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 bg-[var(--accent-bg)] py-3.5 text-xs font-medium tracking-[0.12em] text-[var(--accent-fg)] uppercase hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  {t.confirmOrderBtn}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
