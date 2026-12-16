import { StoreSettings } from '../types';

export const STORE_SETTINGS_STORAGE_KEY = 'sukoon_store_settings_v1';

export const STORE_CONFIG: StoreSettings = {
  nameAr: 'نور سكون',
  nameEn: 'Noor Sukoon',
  taglineAr: 'للثريات والإنارة الفاخرة',
  taglineEn: 'Luxury Lighting & Chandeliers',
  logo: '/logo.png',
  logoTaglineAr: 'حيث يسكن الضوء',
  logoEst: 'EST. 2024',
  whatsappRaw: '966555660398',
  whatsappDisplay: '966555660398',
  whatsappLink: 'https://wa.me/966555660398',
  email: 'noorsukkoon@gmail.com',
  secondaryEmail: 'fahadahmad1033@gmail.com',
  locationAr: 'المملكة العربية السعودية',
  locationEn: 'Kingdom of Saudi Arabia',
  cr: '1010784920',
  vat: '310849201900003',

  // Shipping & Promo Bar
  freeShippingThreshold: 499,
  shippingFee: 35,
  showPromoBar: true,
  promoTextAr: 'شحن مجاني لكافة مدن المملكة للطلبات فوق 499 ر.س · ضمان سنتين من الوكيل المعتمد',
  promoTextEn: 'Free shipping across KSA on orders above 499 SAR · 2-Year Authorized Dealer Warranty',
  freeShippingUnlockedAr: 'تهانينا! حصلت على شحن مجاني لكافة مدن المملكة 🎉',
  freeShippingProductNoteAr: 'شحن سريع ومجاني للطلبات فوق 499 ر.س',
  productStockTextAr: 'متوفر في المستودع وجاهز للشحن الفوري',
  defaultWarrantyAr: 'سنتان من الوكيل المعتمد',
  productAlloyNoteAr: 'كريستال ومعدن نقي مقاوم للصدأ',
  vatLabelAr: 'شامل ضريبة القيمة المضافة',

  // Hero & Trust Strip
  heroKickerAr: 'مجموعة الشتاء والربيع 2026',
  heroTitlePrefixAr: 'إضاءة تصنع',
  heroTitleHighlightAr: 'هدوء وسكينة المكان',
  heroTitleSuffixAr: 'بأعلى معايير الفخامة',
  heroSubtitleAr:
    'ثريات كريستالية مختارة، نجف حديث، وأباليك جدارية تمنح مجلسك وبيتك توزيعاً ضوئياً متوازناً ومريحاً للعين، مع ضمان سنتين من الوكيل المعتمد.',
  heroStats: [
    { value: '+15,000', labelAr: 'منزل ومجلس مضاء', labelEn: 'Homes Illuminated' },
    { value: 'سنتين', labelAr: 'ضمان من الوكيل المعتمد', labelEn: 'Authorized Dealer Warranty' },
    { value: '100%', labelAr: 'ضمان جودة وأصالة', labelEn: 'Quality Guaranteed' },
  ],
  trustStripItems: [
    {
      titleAr: 'ضمان سنتين من الوكيل',
      descAr: 'ضمان معتمد ضد عيوب التصنيع والمحولات',
      titleEn: '2-Year Dealer Warranty',
      descEn: 'Official authorized dealer warranty coverage',
    },
    {
      titleAr: 'توصيل سريع وآمن',
      descAr: 'تغليف آمن ضد الكسر لجميع المدن',
      titleEn: 'Express Delivery',
      descEn: 'Shockproof packaging across KSA',
    },
    {
      titleAr: 'استبدال واسترجاع 14 يوم',
      descAr: 'تسوق بثقة تامة وراحة بال',
      titleEn: '14-Day Easy Returns',
      descEn: 'Shop with peace of mind',
    },
    {
      titleAr: 'استشارة هندسية مجاناً',
      descAr: 'مساعدة في حساب مقاسات المجالس',
      titleEn: 'Free Consultation',
      descEn: 'Architectural lighting guidance',
    },
  ],

  // About & Warranty Policies
  aboutTitleAr: 'نصنع من الضوء سكينة ترتقي بمشاعر المكان وفخامته',
  aboutParagraph1Ar:
    'تأسس متجر نور سكون في المملكة العربية السعودية برؤية واضحة: تجاوز مفهوم الإنارة التقليدية الصاخبة نحو إضاءة معمارية هادئة تحترم العين وتوزع النور بتوازن مثالي في المجالس والصالات وغرف النوم.',
  aboutParagraph2Ar:
    'نختار خامات الكريستال النقي، والنحاس المطلي المقاوم للتأكسد، والمحولات الكهربائية المعتمدة وفق معايير هيئة المواصفات والمقاييس والجودة السعودية (SASO)، لنضمن استدامة تدوم لسنوات طويلة.',
  warrantyTitleAr: 'وثيقة ضمان سنتين من الوكيل المعتمد',
  warrantySubtitleAr: 'خدمة ما بعد البيع المباشرة والصيانة المعتمدة',
  warrantyPolicies: [
    {
      titleAr: '1. المحولات والدوائر الكهربائية',
      descAr: 'استبدال فوري وصيانة لأي محول أو شريط إضاءة داخلي يتعطل خلال سنتين من تاريخ الشراء تحت إشراف الوكيل المعتمد.',
      titleEn: '1. Electrical Components',
      descEn: 'Authorized replacement and service for any driver or LED failure occurring within 2 years from purchase.',
    },
    {
      titleAr: '2. استبدال قطع الكريستال',
      descAr: 'نوفر قطع غيار مطابقة للكريستال والزجاج في حال حدوث أي كسر أثناء التركيب أو الاستخدام.',
      titleEn: '2. Crystal Replacements',
      descEn: 'Matching spare crystals and glass pendants stocked for replacement.',
    },
    {
      titleAr: '3. الاسترجاع خلال 14 يوماً',
      descAr: 'يحق للعميل استرجاع أو استبدال المنتج خلال 14 يوماً من الاستلام بحالته الأصلية وكرتونته.',
      titleEn: '3. 14-Day Return Policy',
      descEn: 'Full exchange or return within 14 days of delivery in original packaging.',
    },
  ],

  // Footer & Custom Notes
  footerBioAr:
    'علامة سعودية متخصصة في ابتكار وتوريد الثريات الكريستالية الراقية، النجف الحديث، والإنارة المعمارية المضادة للتوهج، لنصنع في كل مجلس وغرفة لمسة من الفخامة والسكينة.',
  footerVerifiedTextAr: 'موثق بالمركز السعودي للأعمال ومعروف',
  footerGuarantees: [
    'ضمان سنتين من الوكيل المعتمد',
    'شحن سريع ومحمي ضد الكسر',
    'مطابقة للمواصفات السعودية SASO',
    'استرجاع واستبدال مرن 14 يوماً',
  ],
  footerCopyrightAr: 'متجر نور سكون للإنارة الفاخرة. كافة الحقوق محفوظة.',
  customNoticeAr: '',
};

export function normalizeStoreSettings(partial: Partial<StoreSettings>): StoreSettings {
  const merged: StoreSettings = {
    ...STORE_CONFIG,
    ...partial,
    heroStats: Array.isArray(partial.heroStats) ? partial.heroStats : STORE_CONFIG.heroStats,
    trustStripItems: Array.isArray(partial.trustStripItems)
      ? partial.trustStripItems
      : STORE_CONFIG.trustStripItems,
    warrantyPolicies: Array.isArray(partial.warrantyPolicies)
      ? partial.warrantyPolicies
      : STORE_CONFIG.warrantyPolicies,
    footerGuarantees: Array.isArray(partial.footerGuarantees)
      ? partial.footerGuarantees
      : STORE_CONFIG.footerGuarantees,
  };

  const cleanPhone = (merged.whatsappRaw || '').replace(/[^\d]/g, '') || STORE_CONFIG.whatsappRaw;
  merged.whatsappRaw = cleanPhone;
  merged.whatsappDisplay = merged.whatsappDisplay?.trim() || cleanPhone;
  merged.whatsappLink = `https://wa.me/${cleanPhone}`;
  merged.freeShippingThreshold = Math.max(0, Number(merged.freeShippingThreshold) || 0);
  merged.shippingFee = Math.max(0, Number(merged.shippingFee) || 0);
  return merged;
}

export function loadStoreSettingsFromBrowser(): {
  settings: StoreSettings;
  hasLocalSettingsEdits: boolean;
} {
  try {
    const saved = localStorage.getItem(STORE_SETTINGS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        return {
          settings: normalizeStoreSettings(parsed),
          hasLocalSettingsEdits: true,
        };
      }
    }
  } catch (err) {
    console.error('Failed to read store settings from localStorage:', err);
  }
  return {
    settings: STORE_CONFIG,
    hasLocalSettingsEdits: false,
  };
}

export function saveStoreSettingsToBrowser(settings: StoreSettings): StoreSettings {
  const normalized = normalizeStoreSettings(settings);
  try {
    localStorage.setItem(STORE_SETTINGS_STORAGE_KEY, JSON.stringify(normalized));
  } catch (err) {
    console.error('Failed to save store settings to localStorage:', err);
  }
  return normalized;
}

export function resetBrowserStoreSettings(): StoreSettings {
  try {
    localStorage.removeItem(STORE_SETTINGS_STORAGE_KEY);
  } catch (err) {
    console.error('Failed to reset store settings in localStorage:', err);
  }
  return STORE_CONFIG;
}
