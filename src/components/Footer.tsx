import React from 'react';
import { 
  ShieldCheck, 
  PhoneCall, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Truck, 
  Award,
  Sparkles,
  Lock
} from 'lucide-react';
import { ViewMode } from '../types';
import { STORE_CONFIG } from '../data/config';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
  onOpenAdmin?: () => void;
  lang: 'ar' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin, lang }) => {
  const isAr = lang === 'ar';

  return (
    <footer className="bg-[#08090c] border-t border-white/10 text-white/70 text-xs text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Main 4-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Manifesto (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c9a86a] to-[#8c6c2e] p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0d0f14] rounded-[7px] flex items-center justify-center">
                  <span className="font-serif text-base font-bold text-[#c9a86a]">ن</span>
                </div>
              </div>
              <div>
                <span className="text-xl font-bold font-serif text-white block">
                  {isAr ? STORE_CONFIG.nameAr : STORE_CONFIG.nameEn}
                </span>
                <span className="text-[10px] text-[#c9a86a] tracking-wider uppercase block -mt-0.5 font-medium">
                  {isAr ? STORE_CONFIG.taglineAr : STORE_CONFIG.taglineEn}
                </span>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed text-xs">
              {isAr
                ? 'علامة سعودية متخصصة في ابتكار وتوريد الثريات الكريستالية الراقية، المعلقات الحديثة، والإنارة المعمارية المضادة للتوهج، لنصنع في كل مجلس وغرفة لمسة من الفخامة والسكينة.'
                : 'A distinguished Saudi brand specializing in high-end crystal chandeliers, contemporary pendants, and glare-free architectural luminaires engineered for luxurious living.'}
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] text-white/50">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#c9a86a]" />
              <span>{isAr ? 'موثق بالمركز السعودي للأعمال ومعروف' : 'Verified by Saudi Business Center'}</span>
            </div>
          </div>

          {/* Quick Nav (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {isAr ? 'روابط المتجر' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#c9a86a] transition-colors"
                >
                  {isAr ? 'الصفحة الرئيسية' : 'Home'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-[#c9a86a] transition-colors"
                >
                  {isAr ? 'كتالوج الثريات والنجف' : 'Chandeliers & Pendants'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('calculator')}
                  className="hover:text-[#c9a86a] transition-colors"
                >
                  {isAr ? 'حاسبة الإنارة الهندسية' : 'Lighting Calculator'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tracking')}
                  className="hover:text-[#c9a86a] transition-colors"
                >
                  {isAr ? 'تتبع حالة الشحنة' : 'Track Order'}
                </button>
              </li>
            </ul>
          </div>

          {/* Trust & Guarantees (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {isAr ? 'الضمان والخدمات' : 'Guarantees & Support'}
            </h4>
            <ul className="space-y-2 text-white/60">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c9a86a] shrink-0" />
                <span>{isAr ? 'ضمان سنتين من الوكيل المعتمد' : '2-Year Authorized Dealer Warranty'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#c9a86a] shrink-0" />
                <span>{isAr ? 'شحن سريع ومحمي ضد الكسر' : 'Shockproof Fast Delivery'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-[#c9a86a] shrink-0" />
                <span>{isAr ? 'مطابقة للمواصفات السعودية SASO' : 'Certified by SASO Standards'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#c9a86a] shrink-0" />
                <span>{isAr ? 'استرجاع واستبدال مرن 14 يوماً' : '14-Day Easy Returns'}</span>
              </li>
            </ul>
          </div>

          {/* Contact & Location (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {isAr ? 'خدمة العملاء والموقع' : 'Support & Location'}
            </h4>
            <div className="space-y-2.5 text-white/60">
              <a
                href={STORE_CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#c9a86a] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#c9a86a]" />
                <span dir="ltr" className="font-mono">{STORE_CONFIG.whatsappDisplay}</span>
              </a>
              <a 
                href={`mailto:${STORE_CONFIG.email}`}
                className="flex items-center gap-2 hover:text-[#c9a86a] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#c9a86a]" />
                <span dir="ltr" className="font-mono">{STORE_CONFIG.email}</span>
              </a>
              <a 
                href={`mailto:${STORE_CONFIG.secondaryEmail}`}
                className="flex items-center gap-2 hover:text-[#c9a86a] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#c9a86a]" />
                <span dir="ltr" className="font-mono">{STORE_CONFIG.secondaryEmail}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#c9a86a] shrink-0 mt-0.5" />
                <span>
                  {isAr ? STORE_CONFIG.locationAr : STORE_CONFIG.locationEn}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory & Payment Icons Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40">
          <div className="space-y-1 text-center sm:text-start">
            <p>
              {isAr
                ? 'سجل تجاري: 1010784920 · الرقم الضريبي المعتمد (VAT): 310849201900003'
                : 'Commercial Registration: 1010784920 · VAT Number: 310849201900003'}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <p>© 2026 {isAr ? 'متجر نور سكون للإنارة الفاخرة. كافة الحقوق محفوظة.' : 'Noor Sukoon Luxury Lighting. All rights reserved.'}</p>
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  title={isAr ? 'بوابة الإدارة' : 'Admin Portal'}
                  aria-label={isAr ? 'بوابة الإدارة' : 'Admin Portal'}
                  className="p-1 rounded text-white/25 hover:text-[#c9a86a] transition-colors"
                >
                  <Lock className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Payment Method Badges */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-white/80 border border-white/5">
              مدى Mada
            </span>
            <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-white/80 border border-white/5">
              Apple Pay
            </span>
            <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-white/80 border border-white/5">
              Visa / Master
            </span>
            <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-white/80 border border-white/5">
              تمارا Tamara
            </span>
            <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-white/80 border border-white/5">
              تابي Tabby
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
