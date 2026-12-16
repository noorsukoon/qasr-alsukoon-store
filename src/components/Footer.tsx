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
import { ViewMode, StoreSettings } from '../types';
import { STORE_CONFIG } from '../data/config';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
  onOpenAdmin?: () => void;
  lang: 'ar' | 'en';
  settings?: StoreSettings;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin, lang, settings }) => {
  const isAr = lang === 'ar';
  const cfg = settings || STORE_CONFIG;

  return (
    <footer className="bg-[#08090c] border-t border-white/10 text-white/70 text-xs text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Main 4-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Manifesto (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden p-0.5 bg-gradient-to-br from-[#c9a86a] to-[#8c6c2e] shadow-md shadow-[#c9a86a]/15 shrink-0">
                <img
                  src="/logo.png"
                  alt="شعار متجر نور سكون"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="text-xl font-bold font-serif text-white block">
                  {isAr ? cfg.nameAr : cfg.nameEn}
                </span>
                <span className="text-[10px] text-[#c9a86a] tracking-wider uppercase block -mt-0.5 font-medium">
                  {isAr ? cfg.taglineAr : cfg.taglineEn}
                </span>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed text-xs">
              {isAr
                ? cfg.footerBioAr
                : 'A distinguished Saudi brand specializing in high-end crystal chandeliers, contemporary pendants, and glare-free architectural luminaires engineered for luxurious living.'}
            </p>

            {cfg.footerVerifiedTextAr && (
              <div className="flex items-center gap-2 pt-1 text-[11px] text-white/50">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c9a86a]" />
                <span>{isAr ? cfg.footerVerifiedTextAr : 'Verified by Saudi Business Center'}</span>
              </div>
            )}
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
              {cfg.footerGuarantees.map((item, idx) => {
                const IconComp = idx === 0 ? ShieldCheck : idx === 1 ? Truck : idx === 2 ? Award : Sparkles;
                return (
                  <li key={idx} className="flex items-center gap-2">
                    <IconComp className="w-3.5 h-3.5 text-[#c9a86a] shrink-0" />
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact & Location (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {isAr ? 'خدمة العملاء والموقع' : 'Support & Location'}
            </h4>
            <div className="space-y-2.5 text-white/60">
              <a
                href={cfg.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#c9a86a] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#c9a86a]" />
                <span dir="ltr" className="font-mono">{cfg.whatsappDisplay}</span>
              </a>
              <a 
                href={`mailto:${cfg.email}`}
                className="flex items-center gap-2 hover:text-[#c9a86a] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#c9a86a]" />
                <span dir="ltr" className="font-mono">{cfg.email}</span>
              </a>
              {cfg.secondaryEmail && (
                <a 
                  href={`mailto:${cfg.secondaryEmail}`}
                  className="flex items-center gap-2 hover:text-[#c9a86a] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#c9a86a]" />
                  <span dir="ltr" className="font-mono">{cfg.secondaryEmail}</span>
                </a>
              )}
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#c9a86a] shrink-0 mt-0.5" />
                <span>
                  {isAr ? cfg.locationAr : cfg.locationEn}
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
                ? `سجل تجاري: ${cfg.cr} · الرقم الضريبي المعتمد (VAT): ${cfg.vat}`
                : `Commercial Registration: ${cfg.cr} · VAT Number: ${cfg.vat}`}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <p>© 2026 {isAr ? cfg.footerCopyrightAr : 'Noor Sukoon Luxury Lighting. All rights reserved.'}</p>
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
