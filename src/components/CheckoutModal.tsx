import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Truck, 
  CreditCard, 
  Banknote, 
  Smartphone, 
  Printer, 
  MessageCircle, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck,
  Building,
  User,
  Phone,
  MapPin,
  FileText
} from 'lucide-react';
import { CartItem, Order, StoreSettings } from '../types';
import { SAUDI_CITIES } from '../data/products';
import { STORE_CONFIG } from '../data/config';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  grandTotal: number;
  onOrderSuccess: (order: Order) => void;
  lang: 'ar' | 'en';
  settings?: StoreSettings;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  shipping,
  grandTotal,
  onOrderSuccess,
  lang,
  settings,
}) => {
  if (!isOpen) return null;

  const isAr = lang === 'ar';
  const cfg = settings || STORE_CONFIG;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(SAUDI_CITIES[0]);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'applepay' | 'tamara'>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = `NS-${Math.floor(100000 + Math.random() * 900000)}`;
      const trackingNumber = `SMSA-${Math.floor(10000000 + Math.random() * 90000000)}`;
      const vatAmount = Math.round((grandTotal * 15) / 115);

      const newOrder: Order = {
        id: orderId,
        date: new Date().toLocaleDateString('ar-SA', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        items: [...items],
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          city,
          address: address.trim(),
          notes: notes.trim(),
        },
        paymentMethod,
        subtotal,
        discount: 0,
        shipping,
        vat: vatAmount,
        total: grandTotal,
        status: 'confirmed',
        trackingNumber,
      };

      setCreatedOrder(newOrder);
      onOrderSuccess(newOrder);
      setIsSubmitting(false);
      setStep('success');
    }, 600);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#12151c] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-start text-white my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#14161c]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#c9a86a]" />
            <h3 className="text-base sm:text-lg font-bold font-serif text-white">
              {step === 'form'
                ? isAr ? 'إتمام الشراء وتأكيد التوصيل' : 'Secure Checkout & Delivery'
                : isAr ? 'تم تأكيد طلبك بنجاح' : 'Order Confirmed'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmitOrder} className="p-6 space-y-6">
            {/* Step 1: Customer Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a86a]">
                <User className="w-4 h-4" />
                <span>{isAr ? 'بيانات المستلم وعنوان الشحن' : 'Shipping & Recipient Details'}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/70 mb-1">
                    {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? 'مثال: محمد بن سلطان' : 'e.g. Mohammed Al-Saud'}
                    className="w-full bg-[#181b24] border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#c9a86a]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/70 mb-1">
                    {isAr ? 'رقم الجوال * (للتأكيد والخصومات المرتبطة بالعميل)' : 'Mobile Number * (Confirmation & Customer Discounts)'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XXXXXXXX"
                    className="w-full bg-[#181b24] border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white font-mono focus:outline-none focus:border-[#c9a86a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/70 mb-1">
                    {isAr ? 'المدينة *' : 'City *'}
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#181b24] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#c9a86a]"
                  >
                    {SAUDI_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-white/70 mb-1">
                    {isAr ? 'الحي والشارع بالتفصيل *' : 'District & Street *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={isAr ? 'مثال: حي النرجس، شارع أنس بن مالك' : 'District, Street, Villa number'}
                    className="w-full bg-[#181b24] border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#c9a86a]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">
                  {isAr ? 'ملاحظات خاصة للمندوب أو التركيب (اختياري)' : 'Special Delivery Instructions (optional)'}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={isAr ? 'مثال: أرجو الاتصال قبل الوصول بساعة' : 'e.g. Call before arrival'}
                  className="w-full bg-[#181b24] border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>
            </div>

            {/* Step 2: Payment Method */}
            <div className="space-y-3 pt-3 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a86a]">
                <CreditCard className="w-4 h-4" />
                <span>{isAr ? 'طريقة الدفع المفضلة' : 'Select Payment Method'}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* COD */}
                <label
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                    paymentMethod === 'cod'
                      ? 'border-[#c9a86a] bg-[#c9a86a]/10 text-white'
                      : 'border-white/10 bg-[#181b24] text-white/70 hover:border-white/20'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-bold text-sm text-white">
                      <Banknote className="w-4 h-4 text-[#c9a86a]" />
                      <span>{isAr ? 'الدفع عند الاستلام' : 'Cash on Delivery (COD)'}</span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">
                      {isAr ? 'ادفع نقداً أو عبر بطاقة مدى لمندوب التوصيل عند استلام الطلب' : 'Pay via cash or card upon receiving shipment'}
                    </p>
                  </div>
                </label>

                {/* Mada / Visa */}
                <label
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                    paymentMethod === 'card'
                      ? 'border-[#c9a86a] bg-[#c9a86a]/10 text-white'
                      : 'border-white/10 bg-[#181b24] text-white/70 hover:border-white/20'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-bold text-sm text-white">
                      <CreditCard className="w-4 h-4 text-[#c9a86a]" />
                      <span>{isAr ? 'بطاقة مدى / فيزا / ماستركارد' : 'Mada / Credit Card'}</span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">
                      {isAr ? 'دفع إلكتروني آمن ومشفر 100%' : '100% Secure encrypted online payment'}
                    </p>
                  </div>
                </label>

                {/* Apple Pay */}
                <label
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                    paymentMethod === 'applepay'
                      ? 'border-[#c9a86a] bg-[#c9a86a]/10 text-white'
                      : 'border-white/10 bg-[#181b24] text-white/70 hover:border-white/20'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'applepay'}
                    onChange={() => setPaymentMethod('applepay')}
                    className="mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-bold text-sm text-white">
                      <Smartphone className="w-4 h-4 text-[#c9a86a]" />
                      <span>Apple Pay</span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">
                      {isAr ? 'الدفع بلمسة واحدة عبر أجهزة أبل' : 'Quick one-tap checkout'}
                    </p>
                  </div>
                </label>

                {/* Tamara */}
                <label
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                    paymentMethod === 'tamara'
                      ? 'border-[#c9a86a] bg-[#c9a86a]/10 text-white'
                      : 'border-white/10 bg-[#181b24] text-white/70 hover:border-white/20'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'tamara'}
                    onChange={() => setPaymentMethod('tamara')}
                    className="mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-bold text-sm text-white">
                      <Building className="w-4 h-4 text-[#c9a86a]" />
                      <span>{isAr ? 'تمارا / تابي (تقسيط على 4 دفعات)' : 'Tamara / Tabby Split on 4'}</span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">
                      {isAr
                        ? `ادفع ${Math.round(grandTotal / 4)} ر.س اليوم والباقي على 3 أشهر بدون فوائد`
                        : `Pay ${Math.round(grandTotal / 4)} SAR today, remainder over 3 months`}
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Price review summary */}
            <div className="bg-[#181b24] p-4 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex justify-between text-white/70">
                <span>{isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                <span className="font-mono text-white tabular-nums">{subtotal} {isAr ? 'ر.س' : 'SAR'}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>{isAr ? 'رسوم الشحن:' : 'Shipping:'}</span>
                <span className="font-mono text-white tabular-nums">
                  {shipping === 0 ? (isAr ? 'مجاني' : 'Free') : `${shipping} ${isAr ? 'ر.س' : 'SAR'}`}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-white/10 text-sm font-bold text-white">
                <span>{isAr ? 'المبلغ الإجمالي المستحق:' : 'Total Payable:'}</span>
                <span className="font-mono text-lg text-[#c9a86a] tabular-nums">
                  {grandTotal} {isAr ? 'ر.س' : 'SAR'}
                </span>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-[#0d0f14] font-bold text-sm rounded-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#c9a86a]/20 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>{isAr ? 'جاري تجهيز وتأكيد الطلب...' : 'Processing Order...'}</span>
              ) : (
                <>
                  <span>{isAr ? 'تأكيد الطلب الآن' : 'Confirm Order Now'}</span>
                  <ArrowIcon className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          /* Order Confirmation Invoice View */
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold font-serif text-white">
                {isAr ? 'شكراً لثقتكم بمتجر نور سكون!' : 'Thank you for choosing Noor Sukoon!'}
              </h4>
              <p className="text-xs sm:text-sm text-white/70">
                {isAr
                  ? 'تم استلام طلبكم وتأكيده بنجاح، وسيتواصل معكم فريق الدعم لتأكيد موعد الشحن.'
                  : 'Your order has been confirmed and is being prepared for immediate shipment.'}
              </p>
            </div>

            {createdOrder && (
              <div className="bg-[#181b24] border border-white/10 rounded-xl p-5 space-y-4 text-xs">
                {/* Order metadata */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-white/40 block mb-0.5">{isAr ? 'رقم الطلب:' : 'Order ID:'}</span>
                    <span className="font-mono font-bold text-[#e9d5ab]">{createdOrder.id}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block mb-0.5">{isAr ? 'تاريخ الطلب:' : 'Date:'}</span>
                    <span className="font-semibold text-white">{createdOrder.date}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block mb-0.5">{isAr ? 'رقم التتبع (سمسا):' : 'Tracking #:'}</span>
                    <span className="font-mono font-bold text-white">{createdOrder.trackingNumber}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block mb-0.5">{isAr ? 'طريقة الدفع:' : 'Payment:'}</span>
                    <span className="font-semibold text-white">
                      {createdOrder.paymentMethod === 'cod' ? (isAr ? 'عند الاستلام' : 'COD') : (isAr ? 'إلكتروني' : 'Card')}
                    </span>
                  </div>
                </div>

                {/* Recipient info */}
                <div className="space-y-1">
                  <span className="text-white/40 block">{isAr ? 'بيانات الشحن والتوصيل:' : 'Shipping Address:'}</span>
                  <p className="text-white font-medium">
                    {createdOrder.customer.name} · {createdOrder.customer.phone}
                  </p>
                  <p className="text-white/70">
                    {createdOrder.customer.city} - {createdOrder.customer.address}
                  </p>
                </div>

                {/* Items list */}
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <span className="text-white/40 block">{isAr ? 'المنتجات المطلوبة:' : 'Ordered Items:'}</span>
                  {createdOrder.items.map((item) => {
                    const unitPrice = item.selectedPack ? item.selectedPack.price : item.product.price;
                    const packLabel = item.selectedPack
                      ? ` · ${isAr ? item.selectedPack.labelAr : item.selectedPack.labelEn}`
                      : '';
                    return (
                      <div key={`${item.product.id}__${item.selectedPack?.qty ?? 'unit'}`} className="flex justify-between text-white/90">
                        <span>
                          {isAr ? item.product.name : item.product.nameEn}
                          {packLabel} ({item.product.code}) × {item.quantity}
                        </span>
                        <span className="font-mono font-bold text-[#c9a86a] tabular-nums">
                          {Number((unitPrice * item.quantity).toFixed(2))} {isAr ? 'ر.س' : 'SAR'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Totals */}
                <div className="pt-3 border-t border-white/10 flex justify-between items-baseline text-sm font-bold text-white">
                  <span>{isAr ? 'المجموع النهائي المسدد:' : 'Total Paid:'}</span>
                  <span className="font-mono text-lg text-[#c9a86a] tabular-nums">
                    {createdOrder.total} {isAr ? 'ر.س' : 'SAR'}
                  </span>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="space-y-2 pt-2">
              {createdOrder && (
                <a
                  href={`https://wa.me/${cfg.whatsappRaw}?text=${encodeURIComponent(
                    isAr
                      ? `مرحباً ${cfg.nameAr}، قمت بإتمام طلب جديد عبر المتجر الإلكتروني:\n• رقم الطلب: ${createdOrder.id}\n• الاسم: ${createdOrder.customer.name}\n• الجوال: ${createdOrder.customer.phone}\n• المدينة: ${createdOrder.customer.city}\n• الإجمالي: ${createdOrder.total} ر.س\n• طريقة الدفع: ${createdOrder.paymentMethod === 'cod' ? 'عند الاستلام' : 'إلكتروني'}`
                      : `Hello ${cfg.nameEn}, I placed a new order:\n• Order ID: ${createdOrder.id}\n• Name: ${createdOrder.customer.name}\n• Phone: ${createdOrder.customer.phone}\n• Total: ${createdOrder.total} SAR`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-[#25d366]/20 hover:bg-[#25d366]/30 border border-[#25d366]/40 text-[#25d366] text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isAr ? `إشعار المتجر بالطلب عبر واتساب (${cfg.whatsappDisplay})` : `Notify Store on WhatsApp (${cfg.whatsappDisplay})`}</span>
                </a>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handlePrint}
                  className="flex-1 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-2 border border-white/10"
                >
                  <Printer className="w-4 h-4 text-[#c9a86a]" />
                  <span>{isAr ? 'طباعة / حفظ الفاتورة' : 'Print Invoice'}</span>
                </button>

                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 bg-[#c9a86a] text-black text-xs font-bold rounded-lg hover:brightness-110"
                >
                  {isAr ? 'العودة للمتجر ومتابعة التسوق' : 'Back to Store'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
