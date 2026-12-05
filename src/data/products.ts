import { Product, Review } from '../types';
import rawProducts from './products.json';

export const ADMIN_PRODUCTS_STORAGE_KEY = 'sukoon_admin_products_v1';

const CAT_EN_MAP: Record<string, string> = {
  'ثريات ونجف': 'Chandeliers & Pendants',
  'أباليك جدارية': 'Wall Sconces & Uplights',
  'إنارة خارجية': 'Outdoor Lighting',
  'أباجورات': 'Lamps & Luminaires',
  'سبوت وإضاءة موجهة': 'Architectural Spotlights',
  'مفاتيح وأفياش': 'Switches & Outlets',
};

// Enrich a raw product record with English translations, ratings, and clean image defaults
export function enrichProduct(p: any): Product {
  let nameEn = p.nameEn || p.name;
  let catEn = p.catEn || CAT_EN_MAP[p.cat] || 'Chandeliers & Pendants';
  let descEn = p.descEn || p.desc;

  if (p.cat === 'ثريات ونجف') {
    catEn = 'Chandeliers & Pendants';
    if (p.id === 'p1' && !p.nameEn) {
      nameEn = 'Qasr Al-Sukoon Luxury Crystal Chandelier';
      descEn = 'A regal 24W crystal chandelier delivering balanced warm lighting for grand majlis spaces.';
    } else if (p.id === 'p2' && !p.nameEn) {
      nameEn = 'Spiral Crystal Chandelier with Luminous Spheres';
      descEn = 'Fluid spiral crystal cascades with luminous spheres for grand living halls.';
    } else if (p.id === 'p3' && !p.nameEn) {
      nameEn = 'Interlocking Crystal Infinity Chandelier';
      descEn = 'Precision-cut K9 crystal refractions adding distinguished luxury over dining areas.';
    } else if (p.id === 'p4' && !p.nameEn) {
      nameEn = 'Golden Wave Contemporary Dining Chandelier';
      descEn = 'Flowing golden waves casting ambient warm glow across dining surfaces.';
    } else if (p.id === 'p5' && !p.nameEn) {
      nameEn = 'Dual Ring Minimalist Black Chandelier';
      descEn = 'Architectural dual geometric rings with soft 3000K warm diffuse lighting.';
    } else if (p.id === 'p6' && !p.nameEn) {
      nameEn = 'Oval Crystal Rings Dining Luminaire';
      descEn = 'Oval crystal composition refracting vibrant ambient light for luxury dining.';
    } else if (p.id === 'p7' && !p.nameEn) {
      nameEn = 'Black Linear Wave Island Pendant';
      descEn = 'Sleek sculpted matte black wave pendant tailored for long counters and dining tables.';
    } else if (p.id === 'p8' && !p.nameEn) {
      nameEn = 'Minimalist White Linear Bar Pendant';
      descEn = 'Direct functional downlight for kitchen islands and dining tables.';
    } else if (p.id === 'p9' && !p.nameEn) {
      nameEn = 'Triple Geometric Cube Pendant';
      descEn = 'Staggered geometric pendant cubes with warm amber illumination.';
    } else if (p.id === 'p24' && !p.nameEn) {
      nameEn = 'Dual Cylinder Cascade Crystal Gold Pendant';
      descEn = 'A sophisticated dual-drop cylindrical pendant with faceted crystal collar and spiral air-twist base in polished gold.';
    } else if (p.id === 'p25' && !p.nameEn) {
      nameEn = 'Contemporary Spiral Ribbon LED Chandelier - Chrome';
      descEn = 'Flowing fluid curves with mirror-chrome finish and integrated uniform warm LED lighting.';
    } else if (p.id === 'p26' && !p.nameEn) {
      nameEn = 'Architectural Butterfly Faceted Crystal Chandelier';
      descEn = 'Laser-textured crystal butterfly wings radiating around a polished gold centerpiece with ambient warm glow.';
    } else if (p.id === 'p27' && !p.nameEn) {
      nameEn = '3-Ring Flush Mount Modern Black Chandelier';
      descEn = 'Tri-ring flush mount matte black ceiling chandelier with 3 selectable color temperatures for contemporary living rooms.';
    }
  } else if (p.cat === 'أباليك جدارية') {
    catEn = 'Wall Sconces & Uplights';
    if (p.id === 'p10' && !p.nameEn) {
      nameEn = 'Horizontal Crystal Bubble Wall Sconce - Gold';
      descEn = 'Polished gold wall fixture with dual bubble-infused crystal tubes offering serene, glare-free wall wash.';
    } else if (p.id === 'p11' && !p.nameEn) {
      nameEn = 'Dual Wave Ribbon Wall Sconce (Gold & Black)';
      descEn = 'Graceful sculptural spiral curves transforming hallways into paths of warm light.';
    } else if (p.id === 'p12' && !p.nameEn) {
      nameEn = 'Interlocking Rectangular Gold Wall Sconce';
      descEn = 'Dual rectangular overlapping frames casting a comfortable geometric halo.';
    } else if (p.id === 'p13' && !p.nameEn) {
      nameEn = 'Sculptural Black S-Curve Wall Sconce';
      descEn = 'Minimalist matte black ribbon creating high contrast artistic wall ambiance.';
    } else if (p.id === 'p14' && !p.nameEn) {
      nameEn = 'Twisted Ribbon Accent Wall Light';
      descEn = 'Three-dimensional twisted ribbon providing indirect comfortable illumination.';
    } else if (p.id === 'p15' && !p.nameEn) {
      nameEn = 'Flush Minimalist White Wall Sconce';
      descEn = 'Seamless white architectural sconce that melts into modern walls.';
    } else if (p.id === 'p28' && !p.nameEn) {
      nameEn = 'Natural Wood & Matte Black Arm Sconce';
      descEn = 'Warm wooden wall mount paired with a sleek black metal arm and linen fabric shade for bedside calm.';
    } else if (p.id === 'p29' && !p.nameEn) {
      nameEn = 'Modern Black Oval Acrylic Wall Sconce (3-CCT)';
      descEn = 'Contemporary matte black pill-shaped wall light with smooth diffused 3-color LED illumination.';
    } else if (p.id === 'p31' && !p.nameEn) {
      nameEn = 'Linear Rose-Gold Vertical Wall Sconce';
      descEn = '60cm minimalist linear acrylic tube wall sconce in brushed rose-gold with warm 3000K glow.';
    } else if (p.id === 'p32' && !p.nameEn) {
      nameEn = 'Black Mirror & Vanity Bar Light (3-CCT)';
      descEn = 'Moisture-resistant matte black vanity sconce with 3 switchable light temperatures for mirrors.';
    } else if (p.id === 'p33' && !p.nameEn) {
      nameEn = 'Rose-Gold Mirror & Vanity Bar Light (3-CCT)';
      descEn = 'Corrosion-resistant brushed gold vanity mirror bar light with 3 selectable color temperatures.';
    } else if (p.id === 'p34' && !p.nameEn) {
      nameEn = 'Architectural Black Frame Dual-Rod Wall Sconce';
      descEn = 'Framed matte black architectural wall fixture housing dual linear light rods with 3-CCT control.';
    } else if (p.id === 'p35' && !p.nameEn) {
      nameEn = 'Modern Black Wall Sconce with Opal Globe';
      descEn = 'Geometric matte black rods paired with an opal glass diffuser sphere and 3-CCT LED.';
    } else if (p.id === 'p36' && !p.nameEn) {
      nameEn = 'Sculpted White Feather Wall Sconce - Medium';
      descEn = 'Artistic feather relief sconce with gold accent throwing a warm indirect halo across feature walls.';
    }
  } else if (p.cat === 'إنارة خارجية') {
    catEn = 'Outdoor Lighting';
    if (p.id === 'p30' && !p.nameEn) {
      nameEn = 'Outdoor Islamic Geometric LED Wall Light';
      descEn = 'Weather-resistant aluminum exterior wall sconce featuring laser-cut geometric patterns and warm 3000K glow.';
    }
  } else if (p.cat === 'أباجورات') {
    catEn = 'Lamps & Luminaires';
    if (p.id === 'p16' && !p.nameEn) {
      nameEn = 'Classic Floor Standing Lamp with Linen Shade';
      descEn = 'Chrome standing lamp with natural tailored linen shade for intimate living room reading.';
    } else if (p.id === 'p17' && !p.nameEn) {
      nameEn = 'Curved Modern Table Lamp with Linen Shade';
      descEn = 'Artistic curved bedside and console lamp with crystal collar accent.';
    } else if (p.id === 'p37' && !p.nameEn) {
      nameEn = 'Cordless Rechargeable Table Lamp - White (3-CCT)';
      descEn = 'Portable touch-dimmable aluminum table lamp with rechargeable battery and 3 color temperatures.';
    } else if (p.id === 'p38' && !p.nameEn) {
      nameEn = 'Cordless Rechargeable Table Lamp - Black (3-CCT)';
      descEn = 'Sleek matte black wireless rechargeable table lamp with 3-stage touch color temperature control.';
    }
  } else if (p.cat === 'سبوت وإضاءة موجهة') {
    catEn = 'Architectural Spotlights';
    if (p.id === 'p18' && !p.nameEn) {
      nameEn = 'Anti-Glare Deep Recessed Downlight 10W (Black)';
      descEn = 'Deep baffle optic hiding the light source directly from sight with 700 lumens.';
    } else if (p.id === 'p19' && !p.nameEn) {
      nameEn = 'Anti-Glare Recessed Downlight 7W (White)';
      descEn = 'Discreet 7W downlight offering 455 lumens of comfortable natural illumination.';
    }
  } else if (p.cat === 'مفاتيح وأفياش') {
    catEn = 'Switches & Outlets';
    if (p.id === 'p20' && !p.nameEn) {
      nameEn = '4-Gang Modern Brushed Silver Wall Switch';
      descEn = 'Frameless brushed silver plate with subtle LED location indicator.';
    } else if (p.id === 'p21' && !p.nameEn) {
      nameEn = '1-Gang Modern Brushed Silver Wall Switch';
      descEn = 'Single gang scratch-resistant switch plate with tactile feedback.';
    } else if (p.id === 'p22' && !p.nameEn) {
      nameEn = '13A Switched Socket with Indicator (Silver)';
      descEn = 'Safety shuttered 13A wall socket with switch and red pilot indicator.';
    } else if (p.id === 'p23' && !p.nameEn) {
      nameEn = 'Rotary Fan / Dimmer Control Switch (Silver)';
      descEn = 'Smooth rotary controller for ceiling fan speed and luminaire dimming.';
    }
  }

  const cleanImages = Array.isArray(p.images)
    ? p.images.filter((s: unknown): s is string => typeof s === 'string' && s.trim().length > 0)
    : [];
  const primaryImg = (typeof p.img === 'string' && p.img.trim()) || cleanImages[0] || '/products/Qa.jpg';
  const finalImages = cleanImages.length > 0 ? cleanImages : [primaryImg];

  const charSeed = typeof p.id === 'string' && p.id.length > 1 ? p.id.charCodeAt(1) : 5;

  return {
    ...p,
    img: finalImages[0],
    images: finalImages,
    warranty: p.warranty || 'سنتان من الوكيل المعتمد',
    nameEn,
    catEn,
    descEn,
    rating: p.rating ?? 4.8 + ((charSeed % 4) * 0.05),
    reviewsCount: p.reviewsCount ?? 14 + (charSeed * 3) % 40,
  };
}

export const PRODUCTS: Product[] = (rawProducts as any[]).map(enrichProduct);

export function toRawProductsPayload(products: Product[]): Record<string, unknown>[] {
  return products.map((p) => {
    const cleanImages = Array.from(
      new Set([...(p.images || []), p.img].filter((u) => typeof u === 'string' && u.trim().length > 0))
    );
    const out: Record<string, unknown> = {
      id: p.id,
      code: p.code,
      name: p.name,
      cat: p.cat,
      sub: p.sub,
      price: Number(p.price),
      old: Number(p.old),
      color: p.color,
      img: cleanImages[0] || p.img,
      images: cleanImages,
    };
    if (p.specsImg && p.specsImg.trim()) {
      out.specsImg = p.specsImg.trim();
    }
    out.desc = p.desc;
    out.size = p.size;
    out.watt = p.watt;
    out.temp = p.temp;
    out.material = p.material;
    if (p.warranty && p.warranty.trim() && p.warranty.trim() !== 'سنتان من الوكيل المعتمد') {
      out.warranty = p.warranty.trim();
    }
    if (p.best) out.best = true;
    if (p.fresh) out.fresh = true;
    if (p.badge && p.badge.trim()) out.badge = p.badge.trim();
    return out;
  });
}

export function serializeProductsForExport(products: Product[]): string {
  return JSON.stringify(toRawProductsPayload(products), null, 2) + '\n';
}

export function loadProductsFromBrowser(): { products: Product[]; hasLocalEdits: boolean } {
  try {
    const saved = localStorage.getItem(ADMIN_PRODUCTS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return {
          products: parsed.map(enrichProduct),
          hasLocalEdits: true,
        };
      }
    }
  } catch (err) {
    console.error('Failed to read saved products from localStorage:', err);
  }
  return {
    products: PRODUCTS,
    hasLocalEdits: false,
  };
}

export function saveProductsToBrowser(products: Product[]): Product[] {
  const raw = toRawProductsPayload(products);
  try {
    localStorage.setItem(ADMIN_PRODUCTS_STORAGE_KEY, JSON.stringify(raw));
  } catch (err) {
    console.error('Failed to save products to localStorage:', err);
  }
  return raw.map(enrichProduct);
}

export function resetBrowserProducts(): Product[] {
  try {
    localStorage.removeItem(ADMIN_PRODUCTS_STORAGE_KEY);
  } catch (err) {
    console.error('Failed to reset products in localStorage:', err);
  }
  return PRODUCTS;
}

export const CATEGORIES = [
  { id: 'ثريات ونجف', nameAr: 'ثريات ونجف', nameEn: 'Chandeliers & Pendants', icon: 'Crown' },
  { id: 'أباليك جدارية', nameAr: 'أباليك جدارية', nameEn: 'Wall Sconces', icon: 'Lamp' },
  { id: 'إنارة خارجية', nameAr: 'إنارة خارجية', nameEn: 'Outdoor Lighting', icon: 'Sun' },
  { id: 'أباجورات', nameAr: 'أباجورات', nameEn: 'Floor & Table Lamps', icon: 'LampFloor' },
  { id: 'سبوت وإضاءة موجهة', nameAr: 'سبوت وإضاءة موجهة', nameEn: 'Spotlights & Downlights', icon: 'Eye' },
  { id: 'مفاتيح وأفياش', nameAr: 'مفاتيح وأفياش', nameEn: 'Switches & Outlets', icon: 'ToggleRight' },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'p1',
    author: 'المهندس سلطان القحطاني',
    city: 'الرياض',
    rating: 5,
    date: 'منذ 3 أيام',
    comment: 'ما شاء الله تبارك الله، ثريا قصر السكون خيالية في المجلس الرئيسي! الكريستال نقي جداً وتوزيع الضوء متوازن بدون أي توهّج يزعج الجالسين.',
  },
  {
    id: 'rev-2',
    productId: 'p2',
    author: 'عبدالعزيز الشمري',
    city: 'الخبر',
    rating: 5,
    date: 'منذ أسبوع',
    comment: 'الثريا اللولبية بالكرات المضيئة فخمة جداً، أخذتها لصالة المعيشة وجاءت مطابقة للصور والتغليف كان ممتازاً ومحمياً.',
  },
  {
    id: 'rev-3',
    productId: 'p10',
    author: 'أروى العتيبي',
    city: 'جدة',
    rating: 5,
    date: 'منذ يومين',
    comment: 'أبليك الفقاعات الكريستالي الأفقي قطعة فنية على الجدار! الإضاءة دافئة وناعمة حتى عند إطفائه يبدو أنيقاً جداً.',
  },
  {
    id: 'rev-4',
    productId: 'p16',
    author: 'سارة الدوسري',
    city: 'الدمام',
    rating: 5,
    date: 'منذ 5 أيام',
    comment: 'أباجورة الاستاند الأرضية راقية جداً في ركن الصالة بجانب الكنب، خامة الشيد والكروم ممتازة.',
  },
  {
    id: 'rev-5',
    productId: 'p18',
    author: 'فهد المطيري',
    city: 'القصيم',
    rating: 5,
    date: 'منذ 4 أيام',
    comment: 'سبوتات سكون الغاطسة 10 واط ممتازة ومريحة للعين، التجويف الداخلي يمنع التوهج المباشر.',
  },
  {
    id: 'rev-6',
    productId: 'p24',
    author: 'م. ريان الغامدي',
    city: 'جدة',
    rating: 5,
    date: 'منذ يومين',
    comment: 'تعليقة الكريستال الأسطوانية المزدوجة روعة فوق كونسول المدخل! حركة الفقاعات والتفاصيل الحلزونية داخل الكريستال مع لمعان الذهبي تلفت نظر كل من دخل.',
  },
  {
    id: 'rev-7',
    productId: 'p25',
    author: 'هند الدوسري',
    city: 'الرياض',
    rating: 5,
    date: 'منذ 3 أيام',
    comment: 'ثريا الكروم الحلزونية أخذت حبتين منها فوق جزيرة المطبخ المفتوح، التصميم والتشطيب يفوق التوقعات والإضاءة متجانسة جداً بدون أي نقط ليد ظاهرة.',
  },
  {
    id: 'rev-8',
    productId: 'p26',
    author: 'نورة السبيعي',
    city: 'الدمام',
    rating: 5,
    date: 'أمس',
    comment: 'ثريا الفراشة الكريستالية تجنن بكل معنى الكلمة! تفاصيل الأجنحة ونقوشها مع الإضاءة الدافئة أعطت صالة الجلوس فخامة ولمسة أنثوية ساحرة.',
  },
];

export const SAUDI_CITIES = [
  'الرياض (Riyadh)',
  'جدة (Jeddah)',
  'مكة المكرمة (Makkah)',
  'المدينة المنورة (Madinah)',
  'الدمام (Dammam)',
  'الخبر (Khobar)',
  'الظهران (Dhahran)',
  'الأحساء (Al Ahsa)',
  'بريدة (Buraidah)',
  'عنيزة (Unaizah)',
  'حائل (Hail)',
  'تبوك (Tabuk)',
  'أبها (Abha)',
  'خميس مشيط (Khamis Mushait)',
  'جازان (Jazan)',
  'نجران (Najran)',
  'ينبع (Yanbu)',
  'الجبيل (Jubail)',
  'الطائف (Taif)',
];
