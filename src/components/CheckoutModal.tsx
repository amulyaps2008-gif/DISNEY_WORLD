import { useState, useEffect } from 'react';
import { CheckCircle2, CreditCard, Lock, Smartphone, Truck, X } from 'lucide-react';
import type { CheckoutFormData, OrderConfirmation } from '../types';
import { formatINR } from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderItems: Array<{
    key: string;
    name: string;
    editionLabel: string;
    editionSwatch: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  subtotal: number;
  discount: number;
  promoCodeApplied: string | null;
  shipping: number;
  total: number;
  onOrderComplete: (confirmation: OrderConfirmation) => void;
  confirmation: OrderConfirmation | null;
}

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  pinCode: '',
  paymentMethod: 'upi',
};

export default function CheckoutModal({
  isOpen,
  onClose,
  orderItems,
  subtotal,
  discount,
  promoCodeApplied,
  shipping,
  total,
  onOrderComplete,
  confirmation,
}: CheckoutModalProps) {
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});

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

  useEffect(() => {
    if (!isOpen) {
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const updateField = <K extends keyof CheckoutFormData>(field: K, value: CheckoutFormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, '')))
      next.phone = 'Enter a valid 10-digit mobile number.';
    if (form.address.trim().length < 8) next.address = 'Please provide your delivery address.';
    if (form.city.trim().length < 2) next.city = 'Enter your city.';
    if (!/^\d{6}$/.test(form.pinCode.trim())) next.pinCode = 'Enter a 6-digit PIN code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const orderNum = Math.floor(1000 + Math.random() * 9000);
    const today = new Date();
    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + 4);

    const receipt: OrderConfirmation = {
      orderId: `DW-${today.getFullYear()}-${orderNum}`,
      placedAt: today.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      estimatedDelivery: deliveryDate.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'long',
      }),
      customer: { ...form },
      items: orderItems,
      subtotal,
      discount,
      promoCodeApplied,
      shipping,
      total,
    };

    onOrderComplete(receipt);
    setForm(INITIAL_FORM);
  };

  const paymentLabel =
    confirmation?.customer.paymentMethod === 'upi'
      ? 'UPI'
      : confirmation?.customer.paymentMethod === 'card'
        ? 'Credit / Debit Card'
        : 'Cash on Delivery';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#231F20]/50 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#E8E5E1] shadow-2xl animate-modal-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-[#E8E5E1] flex items-center justify-between">
          <h2 id="checkout-modal-title" className="font-serif text-xl font-medium text-[#231F20]">
            {confirmation ? 'Order Confirmed' : 'Checkout Summary'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="p-1.5 text-[#595254] hover:text-[#231F20] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmation ? (
          <div className="p-6 sm:p-10">
            <div className="text-center max-w-md mx-auto mb-8">
              <CheckCircle2
                className="w-12 h-12 text-[#E05297] mx-auto mb-4"
                strokeWidth={1.5}
              />
              <p className="text-xs uppercase tracking-[0.1em] text-[#595254] mb-1">
                Order #{confirmation.orderId}
              </p>
              <h3 className="font-serif text-3xl text-[#231F20] font-medium mb-2">
                Thank you, {confirmation.customer.fullName.split(' ')[0]}
              </h3>
              <p className="text-sm text-[#595254] leading-relaxed">
                Your DISNEY WORLD keepsakes are being thoughtfully packed. A confirmation receipt has
                been prepared for <span className="text-[#231F20]">{confirmation.customer.email}</span>.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-[#E8E5E1] p-5 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-[#E8E5E1] text-xs">
                <div>
                  <p className="text-[#7D7477] uppercase tracking-wide mb-1">Estimated Delivery</p>
                  <p className="font-medium text-[#231F20]">{confirmation.estimatedDelivery}</p>
                </div>
                <div>
                  <p className="text-[#7D7477] uppercase tracking-wide mb-1">Deliver To</p>
                  <p className="font-medium text-[#231F20]">
                    {confirmation.customer.city} — {confirmation.customer.pinCode}
                  </p>
                </div>
                <div>
                  <p className="text-[#7D7477] uppercase tracking-wide mb-1">Payment</p>
                  <p className="font-medium text-[#231F20]">{paymentLabel}</p>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs">
                {confirmation.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-4">
                    <span className="text-[#231F20]">
                      {item.quantity} × {item.name}{' '}
                      <span className="text-[#7D7477]">({item.editionLabel})</span>
                    </span>
                    <span className="font-medium tabular-nums text-[#231F20] shrink-0">
                      {formatINR(item.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#E8E5E1] space-y-1 text-xs text-[#595254]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatINR(confirmation.subtotal)}</span>
                </div>
                {confirmation.discount > 0 && (
                  <div className="flex justify-between text-[#C84083]">
                    <span>Discount ({confirmation.promoCodeApplied})</span>
                    <span className="tabular-nums">−{formatINR(confirmation.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="tabular-nums">
                    {confirmation.shipping === 0
                      ? 'Complimentary'
                      : formatINR(confirmation.shipping)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 text-sm font-semibold text-[#231F20]">
                  <span>Total Paid</span>
                  <span className="tabular-nums">{formatINR(confirmation.total)}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-3 bg-[#231F20] text-white text-sm font-medium tracking-wide hover:bg-[#E05297] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12">
            {/* Customer Details Column */}
            <div className="md:col-span-7 p-6 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#595254] font-sans">
                Delivery Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#231F20] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full px-3 py-2.5 text-sm border border-[#E8E5E1] bg-[#FAF9F6] focus:bg-white focus:border-[#231F20] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-[#B83260] mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#231F20] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full px-3 py-2.5 text-sm border border-[#E8E5E1] bg-[#FAF9F6] focus:bg-white focus:border-[#231F20] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-[11px] text-[#B83260] mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#231F20] mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="9876543210"
                    className="w-full px-3 py-2.5 text-sm border border-[#E8E5E1] bg-[#FAF9F6] focus:bg-white focus:border-[#231F20] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-[#B83260] mt-1">{errors.phone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#231F20] mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="14 Rose Garden Lane, Indiranagar"
                    className="w-full px-3 py-2.5 text-sm border border-[#E8E5E1] bg-[#FAF9F6] focus:bg-white focus:border-[#231F20] focus:outline-none"
                  />
                  {errors.address && (
                    <p className="text-[11px] text-[#B83260] mt-1">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#231F20] mb-1">City</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="Bengaluru"
                    className="w-full px-3 py-2.5 text-sm border border-[#E8E5E1] bg-[#FAF9F6] focus:bg-white focus:border-[#231F20] focus:outline-none"
                  />
                  {errors.city && (
                    <p className="text-[11px] text-[#B83260] mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#231F20] mb-1">PIN Code</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pinCode}
                    onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
                    placeholder="560038"
                    className="w-full px-3 py-2.5 text-sm border border-[#E8E5E1] bg-[#FAF9F6] focus:bg-white focus:border-[#231F20] focus:outline-none tabular-nums"
                  />
                  {errors.pinCode && (
                    <p className="text-[11px] text-[#B83260] mt-1">{errors.pinCode}</p>
                  )}
                </div>
              </div>

              {/* Payment Method */}
              <div className="pt-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#595254] mb-2.5 font-sans">
                  Payment Method
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'upi' as const, label: 'UPI', Icon: Smartphone },
                    { id: 'card' as const, label: 'Card', Icon: CreditCard },
                    { id: 'cod' as const, label: 'COD', Icon: Truck },
                  ].map(({ id, label, Icon }) => {
                    const active = form.paymentMethod === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateField('paymentMethod', id)}
                        className={`flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#231F20] bg-[#231F20] text-white'
                            : 'border-[#E8E5E1] bg-white text-[#595254] hover:border-[#231F20]/40'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Summary Column */}
            <div className="md:col-span-5 bg-[#FAF9F6] border-t md:border-t-0 md:border-l border-[#E8E5E1] p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#595254] mb-4 font-sans">
                  Order Summary ({orderItems.reduce((s, i) => s + i.quantity, 0)})
                </h3>

                <ul className="space-y-3 max-h-56 overflow-y-auto pr-1">
                  {orderItems.map((item) => (
                    <li key={item.key} className="flex justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <p className="font-medium text-[#231F20] truncate">{item.name}</p>
                        <p className="text-[#7D7477]">
                          {item.editionLabel} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-medium text-[#231F20] tabular-nums shrink-0">
                        {formatINR(item.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-[#E8E5E1] space-y-1.5 text-xs text-[#595254]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-[#231F20] tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#C84083]">
                      <span>Promo ({promoCodeApplied})</span>
                      <span className="tabular-nums">−{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-[#231F20] tabular-nums">
                      {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 mt-2 border-t border-[#E8E5E1] text-base font-semibold text-[#231F20]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatINR(total)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#231F20] text-white text-sm font-medium tracking-wide hover:bg-[#E05297] transition-colors cursor-pointer tabular-nums"
                >
                  Place Order · {formatINR(total)}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#7D7477] mt-2.5">
                  <Lock className="w-3 h-3" />
                  Demo storefront checkout · No real charge
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
