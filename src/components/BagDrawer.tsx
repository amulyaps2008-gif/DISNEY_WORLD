import { useState, useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  STANDARD_SHIPPING_FEE,
  type CartItem,
  type Product,
} from '../types';
import { formatINR } from '../utils/currency';
import ProductVisual from './ProductVisual';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  appliedPromo: string | null;
  onApplyPromo: (code: string) => boolean;
  onRemovePromo: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCheckout: () => void;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export default function BagDrawer({
  isOpen,
  onClose,
  cart,
  products,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  subtotal,
  discount,
  shipping,
  total,
}: BagDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      setPromoError('Enter a promo code to apply.');
      return;
    }
    const success = onApplyPromo(cleaned);
    if (success) {
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError(`Invalid code. Try ${PROMO_CODE} for 10% off.`);
    }
  };

  const resolvedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const edition =
        product.editions.find((e) => e.id === item.editionId) ?? product.editions[0];
      return { item, product, edition };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#231F20]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <aside
        className="relative w-full max-w-md h-full bg-white flex flex-col shadow-2xl animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8E5E1] flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <h2 className="font-serif text-xl font-medium text-[#231F20]">Your Bag</h2>
            <span className="text-xs text-[#595254] tabular-nums">
              ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="p-2 -mr-2 text-[#595254] hover:text-[#231F20] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-3.5 bg-[#FAF9F6] border-b border-[#E8E5E1]">
          <div className="flex items-center gap-2 text-xs text-[#231F20] mb-2">
            <Truck className="w-4 h-4 text-[#E05297] shrink-0" />
            {remaining > 0 ? (
              <span>
                Add <strong className="tabular-nums font-semibold">{formatINR(remaining)}</strong>{' '}
                more for complimentary shipping
              </span>
            ) : (
              <span className="font-medium">
                Complimentary shipping unlocked on your order
              </span>
            )}
          </div>
          <div className="w-full h-1.5 bg-[#E8E5E1] overflow-hidden">
            <div
              className="h-full bg-[#E05297] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Line Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {resolvedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#D4A3B8] mb-4" strokeWidth={1.35} />
              <h3 className="font-serif text-xl text-[#231F20] mb-2">Your bag is empty</h3>
              <p className="text-sm text-[#595254] max-w-xs mb-6">
                Explore Mickey Mouse, Frozen, Rapunzel, Winnie the Pooh, and all your favorite
                Disney World character toys to begin your order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#231F20] text-white text-xs font-medium tracking-wide hover:bg-[#E05297] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8E5E1]">
              {resolvedItems.map(({ item, product, edition }) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <div className="w-20 h-20 shrink-0 bg-[#F4F1EC] overflow-hidden border border-[#E8E5E1]">
                    <ProductVisual product={product} edition={edition} />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-serif text-sm font-medium text-[#231F20] truncate">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#595254] flex items-center gap-1.5 mt-0.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/10 shrink-0"
                            style={{ backgroundColor: edition.swatch }}
                          />
                          <span className="truncate">{edition.label}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1 text-[#8C8385] hover:text-[#231F20] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#E8E5E1] bg-[#FAF9F6]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="p-1.5 text-[#231F20] hover:text-[#E05297] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums text-[#231F20]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="p-1.5 text-[#231F20] hover:text-[#E05297] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#231F20] tabular-nums">
                        {formatINR(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer: Promo Code & Summary */}
        {resolvedItems.length > 0 && (
          <div className="border-t border-[#E8E5E1] bg-[#FAF9F6] px-6 py-5 space-y-4">
            {/* Promo Code Input */}
            <div>
              {appliedPromo ? (
                <div className="flex items-center justify-between px-3 py-2 bg-white border border-[#E8E5E1] text-xs">
                  <span className="flex items-center gap-2 text-[#231F20] font-medium">
                    <Tag className="w-3.5 h-3.5 text-[#E05297]" />
                    Code <strong>{appliedPromo}</strong> applied (10% off)
                  </span>
                  <button
                    type="button"
                    onClick={onRemovePromo}
                    className="text-[#595254] hover:text-[#231F20] underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError('');
                    }}
                    placeholder="Promo code (e.g. DISNEY10)"
                    aria-label="Promo code"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-[#E8E5E1] text-[#231F20] placeholder:text-[#8C8385] uppercase tracking-wide focus:outline-none focus:border-[#231F20]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-medium bg-white border border-[#231F20] text-[#231F20] hover:bg-[#231F20] hover:text-white transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}
              {promoError && <p className="text-[11px] text-[#B83260] mt-1.5">{promoError}</p>}
            </div>

            {/* Pricing Breakdown */}
            <div className="space-y-1.5 text-xs text-[#595254]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#231F20] font-medium tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#C84083]">
                  <span>Discount ({appliedPromo})</span>
                  <span className="tabular-nums font-medium">−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-[#231F20] font-medium tabular-nums">
                  {shipping === 0 ? 'Complimentary' : formatINR(STANDARD_SHIPPING_FEE)}
                </span>
              </div>
              <div className="pt-2.5 mt-2 border-t border-[#E8E5E1] flex justify-between items-baseline text-sm font-semibold text-[#231F20]">
                <span>Total</span>
                <span className="text-base tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full py-3.5 bg-[#231F20] text-white text-sm font-medium tracking-wide hover:bg-[#E05297] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
