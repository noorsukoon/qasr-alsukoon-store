import React, { useState } from 'react';
import { 
  Truck, 
  Search, 
  Package, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  PhoneCall, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingProps {
  orders: Order[];
  lang: 'ar' | 'en';
}

export const OrderTracking: React.FC<OrderTrackingProps> = ({ orders, lang }) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(
    orders.length > 0 ? orders[0] : null
  );
  const [searched, setSearched] = useState(false);

  // Default demo order if user hasn't made an order yet
  const demoOrder: Order = {
    id: 'NS-849201',
    date: isAr ? '2 ديسمبر 2026' : 'December 2, 2026',
    items: [
      {
        product: {
          id: 'p1',
          code: 'NS-001',
          name: 'ثريا قصر السكون الكريستالية الفاخرة',
          nameEn: 'Qasr Al-Sukoon Luxury Crystal Chandelier',
          cat: 'ثريات ونجف',
          sub: 'كريستال كلاسيك',
          price: 449,
          old: 650,
          color: 'ذهبي',
          img: '/products/Qa.jpg',
          desc: 'ثريا فاخرة تمنح المجلس حضوراً هادئاً.',
          size: 'قطر 80 سم × ارتفاع 65 سم',
          watt: '24 واط',
          temp: '3000K دافئ',
          material: 'كريستال ومعدن مطلي بالذهبي',
        },
        quantity: 1,
      },
    ],
    customer: {
      name: 'عبدالرحمن السبيعي',
      phone: '0501234567',
      city: 'الرياض (حي الملقا)',
      address: 'شارع وادي حنيفة، فيلا 14',
    },
    paymentMethod: 'card',
    subtotal: 700,
    discount: 70,
    shipping: 0,
    vat: 82,
    total: 630,
    status: 'shipped',
    trackingNumber: 'SMSA-93821049',
  };

  const activeOrder = selectedOrder || (orders.length > 0 ? orders[0] : demoOrder);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const q = searchQuery.trim().toUpperCase();
    if (!q) return;

    // Search in orders
    const found = orders.find(
      (o) => o.id.toUpperCase() === q || o.trackingNumber.toUpperCase() === q || o.customer.phone.includes(q)
    );

    if (found) {
      setSelectedOrder(found);
    } else if (q === 'NS-849201' || q.includes('849201')) {
      setSelectedOrder(demoOrder);
    } else {
      setSelectedOrder(null);
    }
  };

  // Timeline steps
  const steps = [
    {
      titleAr: 'تم استلام وتأكيد الطلب',
      titleEn: 'Order Confirmed',
      descAr: 'تم تسجيل الطلب ومطابقة المواصفات الفنية مع المستودع',
      descEn: 'Specs matched and verified in warehouse',
      date: isAr ? '2 ديسمبر - 10:30 ص' : 'Dec 2 - 10:30 AM',
      done: true,
    },
    {
      titleAr: 'الفحص الفني والتغليف المحمي',
      titleEn: 'Quality Inspection & Shockproof Packing',
      descAr: 'فحص الكريستال والمحولات واختبار الإضاءة والتغليف الإسفنجي',
      descEn: 'Crystal & electrical testing completed with safety packaging',
      date: isAr ? '2 ديسمبر - 03:15 م' : 'Dec 2 - 03:15 PM',
      done: true,
    },
    {
      titleAr: 'تم التسليم لشركة سمسا إكسبريس',
      titleEn: 'Handed to Carrier (SMSA)',
      descAr: 'الشحنة غادرت المركز اللوجستي بالرياض ومتجهة لمدينتكم',
      descEn: 'Shipment in transit to local distribution center',
      date: isAr ? '3 ديسمبر - 09:00 ص' : 'Dec 3 - 09:00 AM',
      done: activeOrder.status === 'shipped' || activeOrder.status === 'delivered',
    },
    {
      titleAr: 'التوصيل والاستلام النهائي',
      titleEn: 'Out for Delivery',
      descAr: 'المندوب سيتواصل معكم قبل الوصول بنصف ساعة',
      descEn: 'Courier will call prior to final doorstep delivery',
      date: isAr ? 'متوقع: غداً خلال النهار' : 'Expected: Tomorrow',
      done: activeOrder.status === 'delivered',
    },
  ];

  return (
    <section className="py-12 lg:py-16 bg-[#0c0d10] border-b border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-start">
        {/* Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/20 text-[#c9a86a] text-xs font-semibold">
            <Truck className="w-3.5 h-3.5" />
            <span>{isAr ? 'الخدمات اللوجستية والشحن' : 'Logistics & Live Tracking'}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white tracking-tight">
            {isAr ? 'تتبع حالة شحنتك المباشرة' : 'Track Your Shipment Status'}
          </h2>

          <p className="text-xs sm:text-sm text-white/60">
            {isAr
              ? 'أدخل رقم الطلب الخاص بك (مثال: NS-849201) أو رقم الجوال لمتابعة مسار الشحنة.'
              : 'Enter your order ID (e.g. NS-849201) or phone number to view live transit updates.'}
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'أدخل رقم الطلب (مثال: NS-849201)' : 'Order ID (e.g. NS-849201)'}
              className="w-full bg-[#14161c] border border-white/10 rounded-lg ps-9 pe-4 py-2.5 text-xs text-white placeholder-white/40 font-mono focus:outline-none focus:border-[#c9a86a]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#c9a86a] text-black text-xs font-bold rounded-lg hover:brightness-110 transition-all whitespace-nowrap"
          >
            {isAr ? 'تتبع' : 'Track'}
          </button>
        </form>

        {/* Not Found Alert */}
        {searched && !activeOrder && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs text-center">
            {isAr
              ? 'لم يتم العثور على طلب بهذا الرقم. تأكد من إدخال كود الطلب بشكل صحيح (مثال: NS-849201).'
              : 'No order found with this reference. Please check your order ID and try again.'}
          </div>
        )}

        {/* Active Order Card & Tracking Pipeline */}
        {activeOrder && (
          <div className="bg-[#14161c] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
            {/* Top info bar */}
            <div className="p-5 sm:p-6 bg-[#181b24] border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-white/50 block">
                  {isAr ? 'رقم الشحنة والطلب:' : 'Order & Tracking Reference:'}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold font-mono text-[#c9a86a]">
                    {activeOrder.id}
                  </span>
                  <span className="text-xs font-mono bg-white/5 px-2 py-0.5 rounded text-white/80 border border-white/10">
                    {activeOrder.trackingNumber}
                  </span>
                </div>
              </div>

              <div className="text-end">
                <span className="text-xs text-white/50 block">
                  {isAr ? 'شركة الشحن والتوصيل:' : 'Carrier Partner:'}
                </span>
                <span className="text-xs font-bold text-white">
                  {isAr ? 'سمسا إكسبريس (SMSA Express) - شحن سريع' : 'SMSA Express Delivery'}
                </span>
              </div>
            </div>

            {/* Tracking Progress Timeline */}
            <div className="p-6 sm:p-8 space-y-8">
              <div className="relative">
                {/* Vertical line connecting steps */}
                <div className="absolute start-4 sm:start-5 top-4 bottom-4 w-0.5 bg-white/10" />

                <div className="space-y-8">
                  {steps.map((st, idx) => (
                    <div key={idx} className="relative flex items-start gap-4 sm:gap-6">
                      <div
                        className={`relative z-10 w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center shrink-0 border ${
                          st.done
                            ? 'bg-[#c9a86a] text-black border-[#e9d5ab] shadow-md shadow-[#c9a86a]/20'
                            : 'bg-[#181b24] text-white/30 border-white/10'
                        }`}
                      >
                        {st.done ? (
                          <CheckCircle2 className="w-4 sm:w-5 h-4 sm:h-5" />
                        ) : (
                          <Clock className="w-4 sm:w-5 h-4 sm:h-5" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4
                            className={`text-sm font-bold ${
                              st.done ? 'text-white' : 'text-white/40'
                            }`}
                          >
                            {isAr ? st.titleAr : st.titleEn}
                          </h4>
                          <span className="text-[11px] font-mono text-white/40">
                            {st.date}
                          </span>
                        </div>
                        <p className="text-xs text-white/60 mt-1 leading-relaxed">
                          {isAr ? st.descAr : st.descEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Items & Recipient preview */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-white/70">
                <div className="space-y-1">
                  <span className="text-white/40 font-semibold block uppercase tracking-wider">
                    {isAr ? 'وجهة التسليم:' : 'Destination:'}
                  </span>
                  <p className="text-white font-medium">
                    {activeOrder.customer.name} · {activeOrder.customer.city}
                  </p>
                  <p className="text-white/60">{activeOrder.customer.address}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-white/40 font-semibold block uppercase tracking-wider">
                    {isAr ? 'المنتجات في الشحنة:' : 'Included Luminaires:'}
                  </span>
                  {activeOrder.items.map((i) => (
                    <div key={i.product.id} className="flex justify-between">
                      <span className="text-white">
                        {isAr ? i.product.name : i.product.nameEn} × {i.quantity}
                      </span>
                      <span className="font-mono text-[#c9a86a] font-bold">
                        {Number((i.product.price * i.quantity).toFixed(2))} {isAr ? 'ر.س' : 'SAR'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
