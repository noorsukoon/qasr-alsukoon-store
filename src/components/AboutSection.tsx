import React from 'react';
import { 
  ShieldCheck, 
  RotateCcw, 
  Award, 
  Sparkles, 
  PhoneCall, 
  CheckCircle2, 
  Truck, 
  Layers,
  ArrowLeft,
  ArrowRight,
  Mail
} from 'lucide-react';
import { STORE_CONFIG } from '../data/config';
import { StoreSettings } from '../types';

interface AboutSectionProps {
  onExploreCatalog: () => void;
  lang: 'ar' | 'en';
  settings?: StoreSettings;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onExploreCatalog, lang, settings }) => {
  const isAr = lang === 'ar';
  const cfg = settings || STORE_CONFIG;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 bg-[#0c0d10] border-b border-white/5 text-start">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Brand Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#c9a86a]">
              {isAr ? 'فلسفة نور سكون' : 'Noor Sukoon Design Philosophy'}
            </span>
            <h2 className="text-3xl font-bold font-serif text-white tracking-tight leading-snug">
              {isAr
                ? cfg.aboutTitleAr
                : 'Sculpting Serenity from Light to Elevate the Soul of the Room'}
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              {isAr
                ? cfg.aboutParagraph1Ar
                : 'Noor Sukoon was established in Saudi Arabia with a singular vision: transcending harsh glaring fixtures into balanced, serene architectural lighting that harmonizes with modern luxury interiors.'}
            </p>
            <p className="text-sm text-white/70 leading-relaxed">
              {isAr
                ? cfg.aboutParagraph2Ar
                : 'We strictly curate high-refraction crystals, electroplated anti-oxidation brass alloys, and certified transformers compliant with SASO standards.'}
            </p>
            <div className="pt-2">
              <button
                onClick={onExploreCatalog}
                className="px-6 py-3 bg-[#c9a86a] text-black font-bold text-xs rounded-lg hover:brightness-110 transition-all inline-flex items-center gap-2"
              >
                <span>{isAr ? 'تصفح تشكيلة الإنارة' : 'Explore Collections'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#14161c] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
            <h3 className="text-base font-bold font-serif text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-[#c9a86a]" />
              <span>{isAr ? 'معايير الجودة المعتمدة' : 'Certified Standards'}</span>
            </h3>

            <div className="space-y-4 text-xs text-white/70">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white">{isAr ? 'محولات LED معتمدة' : 'Certified LED Drivers'}</h4>
                  <p>{isAr ? 'خالية من الوميض المزعج (Flicker-Free) لحماية صحة العين.' : 'Zero-flicker technology protecting eye health.'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white">{isAr ? 'كريستال عالي النقاء K9' : 'K9 Optical Pure Crystal'}</h4>
                  <p>{isAr ? 'قص ليزري دقيق يكسر الضوء دون تشويش أو بهتان.' : 'Precision laser-faceted cuts with superior light dispersion.'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white">{isAr ? 'طلاء ميكانيكي مقاوم للرطوبة' : 'Electroplated Anti-Rust Coating'}</h4>
                  <p>{isAr ? 'مقاوم لتغير اللون في كافة مناطق ومناخات المملكة.' : 'Tested against oxidation and regional humidity.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Showroom Reception Banner (Noor Sukoon Identity) */}
        <div className="relative rounded-2xl overflow-hidden border border-[#c9a86a]/30 shadow-2xl bg-[#14161c]">
          <div className="aspect-[21/9] sm:aspect-[16/7] w-full overflow-hidden">
            <img
              src="/products/wq.jpg"
              alt="معرض نور سكون للإنارة الفاخرة"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-6 sm:p-8">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-[#c9a86a] font-bold block">
                {isAr ? 'معرض وهوية نور سكون' : 'Noor Sukoon Showroom & Identity'}
              </span>
              <p className="text-sm sm:text-base font-bold font-serif text-white">
                {isAr ? 'حيث يلتقي التصميم المعماري الحديث بجمال وهدوء الضوء الطبيعي' : 'Where Contemporary Architecture Meets Serene Natural Illumination'}
              </p>
            </div>
          </div>
        </div>

        {/* 2-Year Authorized Dealer Warranty Policy Details */}
        <div className="bg-[#14161c] border border-[#c9a86a]/30 rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#c9a86a]/20 border border-[#c9a86a]/40 flex items-center justify-center text-[#c9a86a]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif text-white">
                  {isAr ? cfg.warrantyTitleAr : '2-Year Authorized Dealer Warranty'}
                </h3>
                <span className="text-xs text-[#c9a86a] font-medium">
                  {isAr ? cfg.warrantySubtitleAr : 'Official After-Sales & Maintenance Support'}
                </span>
              </div>
            </div>

            <div className="text-end space-y-1">
              <span className="text-xs text-white/50 block">{isAr ? 'للمطالبة بالضمان والاستفسار المباشر:' : 'Warranty Inquiries:'}</span>
              <div className="flex flex-col sm:items-end gap-1">
                <a
                  href={cfg.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono font-bold text-[#c9a86a] hover:underline flex items-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span dir="ltr">{cfg.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${cfg.email}`}
                  className="text-xs font-mono text-white/60 hover:text-white flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#c9a86a]" />
                  <span dir="ltr">{cfg.email}</span>
                </a>
                {cfg.secondaryEmail && (
                  <a
                    href={`mailto:${cfg.secondaryEmail}`}
                    className="text-xs font-mono text-white/60 hover:text-white flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#c9a86a]" />
                    <span dir="ltr">{cfg.secondaryEmail}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-white/70">
            {cfg.warrantyPolicies.map((policy, idx) => (
              <div key={idx} className="bg-[#181b24] p-4 rounded-xl border border-white/5 space-y-2">
                <h4 className="font-bold text-white text-sm">
                  {isAr ? policy.titleAr : policy.titleEn || policy.titleAr}
                </h4>
                <p className="leading-relaxed">
                  {isAr ? policy.descAr : policy.descEn || policy.descAr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
