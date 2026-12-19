import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../data/products';
import { CartItem, OrderReceipt } from '../types';
import ProductImage from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      // Reset back to bag step next time drawer opens after completing an order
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
  const shipping =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !formState.fullName.trim() ||
      !formState.email.includes('@') ||
      !formState.address.trim() ||
      !formState.city.trim() ||
      !formState.postalCode.trim()
    ) {
      setFormError('Please complete all required shipping fields.');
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
      shipping,
      total,
      itemCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-vortex-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <aside
        className="w-full max-w-md h-full bg-[#121215] border-l border-zinc-800 flex flex-col shadow-2xl animate-vortex-slide-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-zinc-800/80 shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1.5 -ml-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F4F5]">
              {step === 'bag' && 'Your Bag'}
              {step === 'checkout' && 'Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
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
            aria-label="Close shopping bag"
            className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
          >
            <X className="w-4 h-4 stroke-[2]" />
          </button>
        </div>

        {/* Step: BAG */}
        {step === 'bag' && (
          <>
            {/* Free Shipping Progress Bar */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#0F0F12] border-b border-zinc-800/80 shrink-0">
                <p className="text-xs text-zinc-300 mb-2">
                  {remainingForFreeShipping > 0 ? (
                    <>
                      Add{' '}
                      <span className="font-mono font-medium text-white tabular-nums">
                        ${remainingForFreeShipping}
                      </span>{' '}
                      more for complimentary express shipping.
                    </>
                  ) : (
                    <span>
                      You qualify for complimentary express shipping.
                    </span>
                  )}
                </p>
                <div className="h-1 w-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full bg-[#E11D48] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Itemized List */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-12 h-12 border border-zinc-800 bg-[#0A0A0B] flex items-center justify-center text-zinc-500 mb-4">
                    <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <p className="text-base font-semibold text-[#F4F4F5] mb-1.5">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-zinc-400 max-w-xs mb-6">
                    Explore the collection to add sneakers, heavyweight fleece, or accessories.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 min-h-[42px] bg-[#F4F4F5] text-[#0A0A0B] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-zinc-800/80">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-4 py-5 first:pt-0 last:pb-0"
                    >
                      <div className="w-24 h-20 bg-[#18181B] border border-zinc-800/80 shrink-0 overflow-hidden">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[#F4F4F5] truncate">
                              {item.name}
                            </h3>
                            <p className="text-xs text-zinc-400 mt-0.5 truncate">
                              {item.colorway} · {item.size}
                            </p>
                          </div>
                          <span className="font-mono text-sm text-[#F4F4F5] tabular-nums shrink-0">
                            ${item.price * item.quantity}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-zinc-800 bg-[#0A0A0B]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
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
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-[#E11D48] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Subtotal & Checkout Action */}
            {items.length > 0 && (
              <div className="p-6 bg-[#0F0F12] border-t border-zinc-800/80 space-y-4 shrink-0">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Subtotal</span>
                    <span className="font-mono text-[#F4F4F5] tabular-nums">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Express Shipping</span>
                    <span className="font-mono text-[#F4F4F5] tabular-nums">
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="pt-2.5 mt-1 border-t border-zinc-800 flex items-center justify-between">
                    <span className="font-semibold text-[#F4F4F5]">Total</span>
                    <span className="font-mono text-lg font-medium text-[#F4F4F5] tabular-nums">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[46px] px-5 py-3 bg-[#F4F4F5] text-[#0A0A0B] text-sm font-semibold hover:bg-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 stroke-[2]" />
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
                Enter your dispatch details to confirm your order. Demo checkout — no real payment is charged.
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
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={formState.fullName}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, fullName: e.target.value }))
                    }
                    placeholder="Jordan Mercer"
                    className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="jordan@example.com"
                    className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Shipping Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={formState.address}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, address: e.target.value }))
                    }
                    placeholder="420 Mercer Street, Apt 4B"
                    className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      City
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={formState.city}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, city: e.target.value }))
                      }
                      placeholder="New York"
                      className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Postal Code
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
                      placeholder="10012"
                      className="w-full bg-[#0A0A0B] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#0F0F12] border-t border-zinc-800/80 space-y-4 shrink-0">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-400">
                  Order Total ({itemCount}{' '}
                  {itemCount === 1 ? 'item' : 'items'})
                </span>
                <span className="font-mono text-lg font-medium text-[#F4F4F5] tabular-nums">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full min-h-[46px] px-5 py-3 bg-[#F4F4F5] text-[#0A0A0B] text-sm font-semibold hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                Place Order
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
                  Order #{receipt.orderNumber}
                </p>
                <h3 className="font-display text-3xl font-bold text-[#F4F4F5]">
                  Preparing Shipment
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Thank you, {receipt.customerName}. Your confirmation summary has been recorded for{' '}
                  <span className="text-zinc-200">{receipt.email}</span>.
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-800/80 space-y-2.5 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Dispatch Address</span>
                  <span className="text-right text-zinc-200 max-w-[60%]">
                    {receipt.address}, {receipt.city} {receipt.postalCode}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Items</span>
                  <span className="font-mono text-zinc-200 tabular-nums">
                    {receipt.itemCount}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping</span>
                  <span className="font-mono text-zinc-200 tabular-nums">
                    {receipt.shipping === 0
                      ? 'Free'
                      : `$${receipt.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-zinc-800 flex justify-between font-semibold text-[#F4F4F5]">
                  <span>Total Paid</span>
                  <span className="font-mono tabular-nums">
                    ${receipt.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full mt-8 min-h-[46px] px-5 py-3 bg-[#F4F4F5] text-[#0A0A0B] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
