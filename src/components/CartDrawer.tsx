import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
} from '../data/products';
import { getLocalizedProduct, UI_TEXT } from '../i18n';
import {
  AppliedPromo,
  CartItem,
  Currency,
  Language,
  OrderReceipt,
} from '../types';
import { formatPrice, PROMO_CODES } from '../utils/currency';
import ProductImage from './ProductImage';

interface CartDrawerProps {
  lang: Language;
  currency: Currency;
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export default function CartDrawer({
  lang,
  currency,
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromo | null>(null);
  const [promoError, setPromoError] = useState('');
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [formError, setFormError] = useState('');

  const t = UI_TEXT[lang].cart;
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (!isOpen) {
      if (step === 'confirmed') {
        const timer = setTimeout(() => {
          setStep('bag');
          setReceipt(null);
        }, 250);
        return () => clearTimeout(timer);
      }
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const discount = appliedPromo
    ? (subtotal * appliedPromo.percentOff) / 100
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    items.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = discountedSubtotal + shipping;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    const percentOff = PROMO_CODES[code];
    if (!percentOff) {
      setPromoError(t.promoInvalid);
      return;
    }
    setPromoError('');
    setAppliedPromo({ code, percentOff });
    setPromoInput('');
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !formState.fullName.trim() ||
      !formState.email.includes('@') ||
      !formState.address.trim() ||
      !formState.city.trim() ||
      !formState.postalCode.trim()
    ) {
      setFormError(t.validationError);
      return;
    }
    setFormError('');

    const orderNum = `VX-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      orderNumber: orderNum,
      customerName: formState.fullName.trim(),
      email: formState.email.trim(),
      address: formState.address.trim(),
      city: formState.city.trim(),
      postalCode: formState.postalCode.trim(),
      subtotal,
      discount,
      promoCode: appliedPromo?.code,
      shipping,
      total,
      itemCount,
      currency,
    });
    setAppliedPromo(null);
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-vortex-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.bagTitle}
    >
      <aside
        className={`w-full max-w-md h-full bg-[#121215] ${
          isRtl
            ? 'border-r animate-vortex-slide-left'
            : 'border-l animate-vortex-slide-right'
        } border-zinc-800 flex flex-col shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-zinc-800/80 shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label={t.back}
                className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                {isRtl ? (
                  <ArrowRight className="w-4 h-4" />
                ) : (
                  <ArrowLeft className="w-4 h-4" />
                )}
              </button>
            )}
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F4F5]">
              {step === 'bag' && t.bagTitle}
              {step === 'checkout' && t.checkoutTitle}
              {step === 'confirmed' && t.confirmedTitle}
            </h2>
            {step === 'bag' && (
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                ({itemCount})
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
          >
            <X className="w-4 h-4 stroke-[2]" />
          </button>
        </div>

        {/* Step: BAG */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#0F0F12] border-b border-zinc-800/80 shrink-0">
                <p className="text-xs text-zinc-300 mb-2">
                  {remainingForFreeShipping > 0
                    ? t.freeShippingMore(
                        formatPrice(remainingForFreeShipping, currency, lang)
                      )
                    : t.freeShippingUnlocked}
                </p>
                <div className="h-1 w-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full bg-[#E11D48] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-12 h-12 border border-zinc-800 bg-[#0A0A0B] flex items-center justify-center text-zinc-500 mb-4">
                    <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <p className="text-base font-semibold text-[#F4F4F5] mb-1.5">
                    {t.emptyTitle}
                  </p>
                  <p className="text-sm text-zinc-400 max-w-xs mb-6">
                    {t.emptyBody}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 min-h-[42px] bg-[#F4F4F5] text-[#0A0A0B] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                  >
                    {t.continueShopping}
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-zinc-800/80">
                  {items.map((item) => {
                    const sourceProduct = PRODUCTS.find(
                      (p) => p.id === item.productId
                    );
                    const localized = sourceProduct
                      ? getLocalizedProduct(sourceProduct, lang)
                      : null;
                    const displayName = localized?.name ?? item.name;
                    const displayColor =
                      localized?.getColorwayLabel(item.colorway) ??
                      item.colorway;
                    const displaySize =
                      localized?.getSizeLabel(item.size) ?? item.size;

                    return (
                      <li
                        key={item.key}
                        className="flex gap-4 py-5 first:pt-0 last:pb-0"
                      >
                        <div className="w-24 h-20 bg-[#18181B] border border-zinc-800/80 shrink-0 overflow-hidden">
                          <ProductImage
                            src={item.image}
                            alt={displayName}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-[#F4F4F5] truncate">
                                {displayName}
                              </h3>
                              <p className="text-xs text-zinc-400 mt-0.5 truncate">
                                {displayColor} · {displaySize}
                              </p>
                            </div>
                            <span className="font-mono text-sm text-[#F4F4F5] tabular-nums shrink-0">
                              {formatPrice(
                                item.price * item.quantity,
                                currency,
                                lang
                              )}
                            </span>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-zinc-800 bg-[#0A0A0B]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label={`- ${displayName}`}
                                className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center font-mono text-xs tabular-nums text-[#F4F4F5]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label={`+ ${displayName}`}
                                className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`${t.remove} ${displayName}`}
                              className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-[#E11D48] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{t.remove}</span>
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-[#0F0F12] border-t border-zinc-800/80 space-y-4 shrink-0">
                {/* Promo Code Input */}
                <div className="space-y-2">
                  {appliedPromo ? (
                    <div className="flex items-center justify-between px-3 py-2 bg-[#141417] border border-zinc-800 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-zinc-200 font-medium">
                        <Tag className="w-3.5 h-3.5 text-[#E11D48]" />
                        {t.promoApplied(
                          appliedPromo.code,
                          appliedPromo.percentOff
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAppliedPromo(null)}
                        aria-label={t.promoRemove}
                        className="text-zinc-500 hover:text-[#E11D48] transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <label htmlFor="promo-code-input" className="sr-only">
                        {t.promoLabel}
                      </label>
                      <input
                        id="promo-code-input"
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          if (promoError) setPromoError('');
                        }}
                        placeholder={t.promoPlaceholder}
                        className="flex-1 min-w-0 bg-[#0A0A0B] border border-zinc-800 px-3 py-2 min-h-[38px] text-xs text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 min-h-[38px] border border-zinc-700 bg-[#141417] text-xs font-semibold text-zinc-200 hover:text-white hover:border-zinc-500 transition-colors shrink-0 cursor-pointer"
                      >
                        {t.promoApply}
                      </button>
                    </form>
                  )}
                  {promoError && (
                    <p className="text-[11px] text-[#E11D48]">{promoError}</p>
                  )}
                </div>

                {/* Totals */}
                <div className="space-y-2 text-sm pt-1">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>{t.subtotal}</span>
                    <span className="font-mono text-[#F4F4F5] tabular-nums">
                      {formatPrice(subtotal, currency, lang, {
                        decimals: true,
                      })}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-[#E11D48]">
                      <span>
                        {t.discount} ({appliedPromo?.code})
                      </span>
                      <span className="font-mono tabular-nums">
                        -
                        {formatPrice(discount, currency, lang, {
                          decimals: true,
                        })}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>{t.shipping}</span>
                    <span className="font-mono text-[#F4F4F5] tabular-nums">
                      {shipping === 0
                        ? t.free
                        : formatPrice(shipping, currency, lang, {
                            decimals: true,
                          })}
                    </span>
                  </div>
                  <div className="pt-2.5 mt-1 border-t border-zinc-800 flex items-center justify-between">
                    <span className="font-semibold text-[#F4F4F5]">
                      {t.total}
                    </span>
                    <span className="font-mono text-lg font-medium text-[#F4F4F5] tabular-nums">
                      {formatPrice(total, currency, lang, { decimals: true })}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[46px] px-5 py-3 bg-[#F4F4F5] text-[#0A0A0B] text-sm font-semibold hover:bg-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <span>{t.proceedToCheckout}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 stroke-[2]" />
                  ) : (
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  )}
                </button>
              </div>
            )}
          </>
        )}

        {/* Step: CHECKOUT */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
              <p className="text-xs text-zinc-400 leading-relaxed">
                {t.checkoutNote}
              </p>

              {formError && (
                <p
                  role="alert"
                  className="text-xs text-[#E11D48] bg-[#E11D48]/10 border border-[#E11D48]/30 px-3 py-2"
                >
                  {formError}
                </p>
              )}

              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    {t.fullName}
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={formState.fullName}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, fullName: e.target.value }))
                    }
                    placeholder={t.placeholders.name}
                    className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    {t.email}
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder={t.placeholders.email}
                    className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    {t.address}
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={formState.address}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, address: e.target.value }))
                    }
                    placeholder={t.placeholders.address}
                    className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      {t.city}
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={formState.city}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, city: e.target.value }))
                      }
                      placeholder={t.placeholders.city}
                      className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      {t.postalCode}
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      required
                      value={formState.postalCode}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          postalCode: e.target.value,
                        }))
                      }
                      placeholder={t.placeholders.postal}
                      className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#0F0F12] border-t border-zinc-800/80 space-y-4 shrink-0">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-400">
                  {t.orderTotal} ({itemCount}{' '}
                  {itemCount === 1 ? t.item : t.items})
                </span>
                <span className="font-mono text-lg font-medium text-[#F4F4F5] tabular-nums">
                  {formatPrice(total, currency, lang, { decimals: true })}
                </span>
              </div>
              <button
                type="submit"
                className="w-full min-h-[46px] px-5 py-3 bg-[#F4F4F5] text-[#0A0A0B] text-sm font-semibold hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                {t.placeOrder}
              </button>
            </div>
          </form>
        )}

        {/* Step: CONFIRMED */}
        {step === 'confirmed' && receipt && (
          <div className="flex-1 overflow-y-auto px-6 py-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="w-11 h-11 bg-[#E11D48]/15 text-[#E11D48] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 stroke-[1.75]" />
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs text-zinc-400">
                  {t.orderLabel} #{receipt.orderNumber}
                </p>
                <h3 className="font-display text-3xl font-bold text-[#F4F4F5]">
                  {t.preparingShipment}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {t.thankYou(receipt.customerName, receipt.email)}
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-800/80 space-y-2.5 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>{t.dispatchAddress}</span>
                  <span className="text-end text-zinc-200 max-w-[60%]">
                    {receipt.address}, {receipt.city} {receipt.postalCode}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>{t.items}</span>
                  <span className="font-mono text-zinc-200 tabular-nums">
                    {receipt.itemCount}
                  </span>
                </div>
                {receipt.discount > 0 && (
                  <div className="flex justify-between text-[#E11D48]">
                    <span>
                      {t.discount}{' '}
                      {receipt.promoCode ? `(${receipt.promoCode})` : ''}
                    </span>
                    <span className="font-mono tabular-nums">
                      -
                      {formatPrice(receipt.discount, receipt.currency, lang, {
                        decimals: true,
                      })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>{t.shipping}</span>
                  <span className="font-mono text-zinc-200 tabular-nums">
                    {receipt.shipping === 0
                      ? t.free
                      : formatPrice(receipt.shipping, receipt.currency, lang, {
                          decimals: true,
                        })}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-zinc-800 flex justify-between font-semibold text-[#F4F4F5]">
                  <span>{t.totalPaid}</span>
                  <span className="font-mono tabular-nums">
                    {formatPrice(receipt.total, receipt.currency, lang, {
                      decimals: true,
                    })}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full mt-8 min-h-[46px] px-5 py-3 bg-[#F4F4F5] text-[#0A0A0B] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
            >
              {t.continueShopping}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
