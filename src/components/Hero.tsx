import React from 'react';
import { Calculator, ShieldCheck, Truck, RotateCcw, Award, ArrowLeft, ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../data/config';

interface HeroProps {
  onExploreCatalog: () => void;
  onOpenCalculator: () => void;
  lang: 'ar' | 'en';
}

export const Hero: React.FC<HeroProps> = ({
  onExploreCatalog,
  onOpenCalculator,
  lang,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0d0f14] via-[#12151c] to-[#0d0f14] border-b border-white/5 py-12 lg:py-20">
      {/* Subtle ambient lighting glow */}
      <div className="absolute top-1/4 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#c9a86a]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#b59253]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Campaign Editorial Info (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-start">
            {/* Quiet text kicker with typographic separator */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#c9a86a] uppercase">
              <span>{isAr ? 'مجموعة الشتاء والربيع 2026' : 'Winter / Spring Collection 2026'}</span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? 'متجر نور سكون للإنارة الفاخرة' : 'Noor Sukoon Luxury Lighting'}</span>
            </div>

            {/* Headline with text-wrap: balance */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight text-white leading-tight lg:leading-[1.15]" style={{ textWrap: 'balance' }}>
              {isAr ? (
                <>
                  إضاءة تصنع <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e9d5ab] via-[#c9a86a] to-[#d8b87d]">هدوء وسكينة المكان</span> بأعلى معايير الفخامة
                </>
              ) : (
                <>
                  Lighting Crafted for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e9d5ab] via-[#c9a86a] to-[#d8b87d]">Serenity and Architectural Elegance</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed">
              {isAr
                ? 'ثريات كريستالية مختارة، معلقات حديثة، وأباليك جدارية تمنح مجلسك وبيتك توزيعاً ضوئياً متوازناً ومريحاً للعين، مع ضمان سنتين من الوكيل المعتمد.'
                : 'Curated crystal chandeliers, contemporary pendants, and wall sconces engineered to distribute glare-free ambient light with a 2-year authorized dealer warranty.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-[#0d0f14] font-bold text-sm rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#c9a86a]/25 whitespace-nowrap"
              >
                <span>{isAr ? 'استعراض الكتالوج والأسعار' : 'Explore Catalog & Prices'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCalculator}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/5 hover:bg-white/10 text-white font-medium text-sm rounded-lg border border-white/10 hover:border-white/20 transition-all whitespace-nowrap"
              >
                <Calculator className="w-4 h-4 text-[#c9a86a]" />
                <span>{isAr ? 'حاسبة الإنارة الذكية' : 'Smart Lighting Calculator'}</span>
              </button>
            </div>

            {/* Quick stats / trust highlights */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg">
              <div>
                <span className="block text-xl font-bold font-mono text-[#e9d5ab] tabular-nums">
                  +15,000
                </span>
                <span className="text-xs text-white/60">
                  {isAr ? 'منزل ومجلس مضاء' : 'Homes Illuminated'}
                </span>
              </div>
              <div>
                <span className="block text-xl font-bold font-mono text-[#e9d5ab] tabular-nums">
                  {isAr ? 'سنتين' : '2 Years'}
                </span>
                <span className="text-xs text-white/60">
                  {isAr ? 'ضمان من الوكيل المعتمد' : 'Authorized Dealer Warranty'}
                </span>
              </div>
              <div>
                <span className="block text-xl font-bold font-mono text-[#e9d5ab] tabular-nums">
                  4.9 / 5
                </span>
                <span className="text-xs text-white/60">
                  {isAr ? 'تقييم رضى العملاء' : 'Customer Rating'}
                </span>
              </div>
            </div>
          </div>

          {/* Official Noor Sukoon Brand Banner Showcase (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="relative group cursor-pointer" onClick={onExploreCatalog}>
              {/* Background gradient card frame */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#c9a86a]/30 via-transparent to-[#c9a86a]/20 blur-md group-hover:from-[#c9a86a]/50 transition-all duration-300" />

              <div className="relative rounded-xl overflow-hidden bg-[#14161c] border border-white/10 shadow-2xl">
                {/* Noor Sukoon Banner Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0a0b0e]">
                  <img
                    src="/products/wq.jpg"
                    alt={isAr ? 'بنر متجر نور سكون للإنارة الفاخرة' : 'Noor Sukoon Luxury Lighting Banner'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle bottom blend */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#14161c] via-[#14161c]/40 to-transparent" />
                </div>

                {/* Clean Brand Identity Footer */}
                <div className="p-5 space-y-2.5 text-start">
                  <div className="flex items-center justify-between text-xs text-[#c9a86a] font-semibold">
                    <span>{isAr ? 'الهوية الرسمية للمتجر' : 'Official Store Identity'}</span>
                    <span className="font-mono tracking-wider uppercase">NOOR SUKOON</span>
                  </div>

                  <h3 className="text-lg font-bold font-serif text-white group-hover:text-[#c9a86a] transition-colors">
                    {isAr ? `${STORE_CONFIG.nameAr} — ${STORE_CONFIG.taglineAr}` : `${STORE_CONFIG.nameEn} — ${STORE_CONFIG.taglineEn}`}
                  </h3>

                  <p className="text-xs text-white/70 leading-relaxed">
                    {isAr
                      ? 'تشكيلة متكاملة من الثريات، الأباليك الجدارية، الإنارة الخارجية، والأباجورات العصرية بتغليف آمن وشحن لجميع مدن المملكة.'
                      : 'A complete collection of chandeliers, wall sconces, outdoor luminaires, and modern lamps shipped securely across Saudi Arabia.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Trust Strip below the Hero */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5 text-start">
            <div className="w-10 h-10 rounded-lg bg-[#c9a86a]/10 border border-[#c9a86a]/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#c9a86a]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                {isAr ? 'ضمان سنتين من الوكيل' : '2-Year Dealer Warranty'}
              </h4>
              <p className="text-xs text-white/60">
                {isAr ? 'ضمان معتمد ضد عيوب التصنيع والمحولات' : 'Official authorized dealer warranty coverage'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-start">
            <div className="w-10 h-10 rounded-lg bg-[#c9a86a]/10 border border-[#c9a86a]/20 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-[#c9a86a]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                {isAr ? 'توصيل سريع وآمن' : 'Express Delivery'}
              </h4>
              <p className="text-xs text-white/60">
                {isAr ? 'تغليف آمن ضد الكسر لجميع المدن' : 'Shockproof packaging across KSA'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-start">
            <div className="w-10 h-10 rounded-lg bg-[#c9a86a]/10 border border-[#c9a86a]/20 flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5 text-[#c9a86a]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                {isAr ? 'استبدال واسترجاع 14 يوم' : '14-Day Easy Returns'}
              </h4>
              <p className="text-xs text-white/60">
                {isAr ? 'تسوق بثقة تامة وراحة بال' : 'Shop with peace of mind'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-start">
            <div className="w-10 h-10 rounded-lg bg-[#c9a86a]/10 border border-[#c9a86a]/20 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#c9a86a]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                {isAr ? 'استشارة هندسية مجاناً' : 'Free Consultation'}
              </h4>
              <p className="text-xs text-white/60">
                {isAr ? 'مساعدة في حساب مقاسات المجالس' : 'Architectural lighting guidance'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
