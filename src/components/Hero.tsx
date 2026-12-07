import React, { useMemo } from 'react';
import { Calculator, ShieldCheck, Truck, RotateCcw, Award, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../data/config';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';

interface HeroProps {
  products?: Product[];
  onSelectCategory: (category: string) => void;
  onExploreCatalog: () => void;
  onOpenCalculator: () => void;
  lang: 'ar' | 'en';
}

export const Hero: React.FC<HeroProps> = ({
  products,
  onSelectCategory,
  onExploreCatalog,
  onOpenCalculator,
  lang,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const allProducts = products && products.length > 0 ? products : PRODUCTS;

  // Curate products representing every department
  const showcaseProducts = useMemo(() => {
    const priorityIds = [
      'p40', // ثريا أمواج انسيابية كريستال (108.1 ر.س) - ثريات ونجف
      'p10', // أبليك فقاعات ذهبي - أباليك جدارية
      'p39', // ثريا هندسية فاخرة - ثريات ونجف
      'p30', // إنارة جدارية إسلامية خارجية - إنارة خارجية
      'p37', // أباجورة شحن لاسلكية أبيض - أباجورات
      'p11', // أبليك ويف حلزوني - أباليك جدارية
      'p1',  // ثريا قصر السكون - ثريات ونجف
      'p18', // سبوت لايت عميق مضاد للتوهج - سبوت وإضاءة موجهة
      'p20', // مفتاح جداري فضي - مفاتيح وأفياش
      'p24', // ثريا أسطوانية كريستال - ثريات ونجف
      'p38', // أباجورة شحن لاسلكية أسود - أباجورات
      'p19', // سبوت لايت 7W أبيض - سبوت وإضاءة موجهة
      'p34', // أبليك إطار أسود مزدوج - أباليك جدارية
    ];
    const list: Product[] = [];
    const addedIds = new Set<string>();

    priorityIds.forEach((id) => {
      const found = allProducts.find((p) => p.id === id);
      if (found) {
        list.push(found);
        addedIds.add(found.id);
      }
    });

    allProducts.forEach((p) => {
      if (!addedIds.has(p.id) && list.length < 16) {
        list.push(p);
        addedIds.add(p.id);
      }
    });

    return list;
  }, [allProducts]);

  const tickerList = useMemo(() => [...showcaseProducts, ...showcaseProducts], [showcaseProducts]);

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
                ? 'ثريات كريستالية مختارة، نجف حديث، وأباليك جدارية تمنح مجلسك وبيتك توزيعاً ضوئياً متوازناً ومريحاً للعين، مع ضمان سنتين من الوكيل المعتمد.'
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
                  100%
                </span>
                <span className="text-xs text-white/60">
                  {isAr ? 'ضمان جودة وأصالة' : 'Quality Guaranteed'}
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

                {/* Animated Product Showcase Ticker (Left-to-Right slow steady marquee) */}
                <div className="p-4 sm:p-5 bg-gradient-to-b from-[#14161c] to-[#0d0f14] border-t border-white/10 space-y-3 text-start">
                  {/* Ticker header and prompt */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#c9a86a] animate-pulse" />
                      <span className="font-bold text-white font-serif tracking-wide text-sm">
                        {isAr ? 'تصفح أقسام المتجر' : 'Explore Store Departments'}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#c9a86a] font-medium flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#c9a86a] shrink-0" />
                      <span>{isAr ? 'اضغط على أي قطعة للانتقال لقسمها' : 'Click piece to browse section'}</span>
                    </span>
                  </div>

                  {/* Marquee Ticker Track with side fade masks */}
                  <div className="relative overflow-hidden rounded-xl bg-[#090a0d]/90 border border-white/10 py-2.5 px-1 shadow-inner">
                    {/* Left & Right gradient edge fades */}
                    <div className="pointer-events-none absolute inset-y-0 start-0 w-8 sm:w-12 bg-gradient-to-r from-[#090a0d] to-transparent z-10" />
                    <div className="pointer-events-none absolute inset-y-0 end-0 w-8 sm:w-12 bg-gradient-to-l from-[#090a0d] to-transparent z-10" />

                    {/* Infinite moving strip from left to right */}
                    <div
                      dir="ltr"
                      className="flex items-center gap-3 w-max animate-ticker-ltr hover:[animation-play-state:paused]"
                    >
                      {tickerList.map((prod, idx) => (
                        <button
                          key={`${prod.id}-${idx}`}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectCategory(prod.cat);
                          }}
                          className="group/card flex items-center gap-2.5 p-2 rounded-lg bg-[#14161e]/90 hover:bg-[#1f2330] border border-white/10 hover:border-[#c9a86a] transition-all duration-200 text-start cursor-pointer hover:shadow-lg hover:shadow-[#c9a86a]/15 hover:-translate-y-0.5 shrink-0"
                          title={isAr ? `انقر للذهاب إلى قسم ${prod.cat}` : `Click to view ${prod.catEn || prod.cat}`}
                        >
                          {/* Miniature Product Photo */}
                          <div className="w-14 h-14 rounded-md overflow-hidden bg-[#07080a] border border-white/10 shrink-0 relative">
                            <img
                              src={prod.img}
                              alt={isAr ? prod.name : prod.nameEn || prod.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-300"
                            />
                            {/* Department indicator dot */}
                            <div className="absolute bottom-1 end-1 w-1.5 h-1.5 rounded-full bg-[#c9a86a] ring-2 ring-black" />
                          </div>

                          {/* Product and Category Info */}
                          <div
                            dir={isAr ? 'rtl' : 'ltr'}
                            className="space-y-0.5 text-start pe-1"
                          >
                            <span className="text-[10px] font-semibold text-[#c9a86a] block leading-none">
                              {isAr ? prod.cat : prod.catEn}
                            </span>
                            <span className="text-xs font-bold text-white group-hover/card:text-[#e9d5ab] transition-colors truncate block max-w-[125px] sm:max-w-[145px]">
                              {isAr ? prod.name : prod.nameEn}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-mono font-bold text-[#e9d5ab] tabular-nums">
                                {prod.price} {isAr ? 'ر.س' : 'SAR'}
                              </span>
                              <span className="text-[9px] text-white/40 group-hover/card:text-[#c9a86a] transition-colors">
                                {isAr ? '← تصفح' : 'View →'}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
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
