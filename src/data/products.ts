import { Product, Review } from '../types';
import rawProducts from './products.json';

// Enrich products with English translations, ratings, and reviews count
export const PRODUCTS: Product[] = (rawProducts as any[]).map((p) => {
  let nameEn = p.name;
  let catEn = 'Chandeliers & Pendants';
  let descEn = p.desc;

  if (p.cat === 'ثريات ونجف') {
    catEn = 'Chandeliers & Pendants';
    if (p.id === 'p1') {
      nameEn = 'Qasr Al-Sukoon Luxury Crystal Chandelier';
      descEn = 'A regal 24W crystal chandelier delivering balanced warm lighting for grand majlis spaces.';
    } else if (p.id === 'p2') {
      nameEn = 'Spiral Crystal Chandelier with Luminous Spheres';
      descEn = 'Fluid spiral crystal cascades with luminous spheres for grand living halls.';
    } else if (p.id === 'p3') {
      nameEn = 'Interlocking Crystal Infinity Chandelier';
      descEn = 'Precision-cut K9 crystal refractions adding distinguished luxury over dining areas.';
    } else if (p.id === 'p4') {
      nameEn = 'Golden Wave Contemporary Dining Chandelier';
      descEn = 'Flowing golden waves casting ambient warm glow across dining surfaces.';
    } else if (p.id === 'p5') {
      nameEn = 'Dual Ring Minimalist Black Chandelier';
      descEn = 'Architectural dual geometric rings with soft 3000K warm diffuse lighting.';
    } else if (p.id === 'p6') {
      nameEn = 'Oval Crystal Rings Dining Luminaire';
      descEn = 'Oval crystal composition refracting vibrant ambient light for luxury dining.';
    } else if (p.id === 'p7') {
      nameEn = 'Black Linear Wave Island Pendant';
      descEn = 'Sleek sculpted matte black wave pendant tailored for long counters and dining tables.';
    } else if (p.id === 'p8') {
      nameEn = 'Minimalist White Linear Bar Pendant';
      descEn = 'Direct functional downlight for kitchen islands and dining tables.';
    } else if (p.id === 'p9') {
      nameEn = 'Triple Geometric Cube Pendant';
      descEn = 'Staggered geometric pendant cubes with warm amber illumination.';
    } else if (p.id === 'p24') {
      nameEn = 'Dual Cylinder Cascade Crystal Gold Pendant';
      descEn = 'A sophisticated dual-drop cylindrical pendant with faceted crystal collar and spiral air-twist base in polished gold.';
    } else if (p.id === 'p25') {
      nameEn = 'Contemporary Spiral Ribbon LED Chandelier - Chrome';
      descEn = 'Flowing fluid curves with mirror-chrome finish and integrated uniform warm LED lighting.';
    } else if (p.id === 'p26') {
      nameEn = 'Architectural Butterfly Faceted Crystal Chandelier';
      descEn = 'Laser-textured crystal butterfly wings radiating around a polished gold centerpiece with ambient warm glow.';
    } else if (p.id === 'p27') {
      nameEn = '3-Ring Flush Mount Modern Black Chandelier';
      descEn = 'Tri-ring flush mount matte black ceiling chandelier with 3 selectable color temperatures for contemporary living rooms.';
    }
  } else if (p.cat === 'أباليك جدارية') {
    catEn = 'Wall Sconces & Uplights';
    if (p.id === 'p10') {
      nameEn = 'Horizontal Crystal Bubble Wall Sconce - Gold';
      descEn = 'Polished gold wall fixture with dual bubble-infused crystal tubes offering serene, glare-free wall wash.';
    } else if (p.id === 'p11') {
      nameEn = 'Dual Wave Ribbon Wall Sconce (Gold & Black)';
      descEn = 'Graceful sculptural spiral curves transforming hallways into paths of warm light.';
    } else if (p.id === 'p12') {
      nameEn = 'Interlocking Rectangular Gold Wall Sconce';
      descEn = 'Dual rectangular overlapping frames casting a comfortable geometric halo.';
    } else if (p.id === 'p13') {
      nameEn = 'Sculptural Black S-Curve Wall Sconce';
      descEn = 'Minimalist matte black ribbon creating high contrast artistic wall ambiance.';
    } else if (p.id === 'p14') {
      nameEn = 'Twisted Ribbon Accent Wall Light';
      descEn = 'Three-dimensional twisted ribbon providing indirect comfortable illumination.';
    } else if (p.id === 'p15') {
      nameEn = 'Flush Minimalist White Wall Sconce';
      descEn = 'Seamless white architectural sconce that melts into modern walls.';
    } else if (p.id === 'p28') {
      nameEn = 'Natural Wood & Matte Black Arm Sconce';
      descEn = 'Warm wooden wall mount paired with a sleek black metal arm and linen fabric shade for bedside calm.';
    } else if (p.id === 'p29') {
      nameEn = 'Modern Black Oval Acrylic Wall Sconce (3-CCT)';
      descEn = 'Contemporary matte black pill-shaped wall light with smooth diffused 3-color LED illumination.';
    } else if (p.id === 'p31') {
      nameEn = 'Linear Rose-Gold Vertical Wall Sconce';
      descEn = '60cm minimalist linear acrylic tube wall sconce in brushed rose-gold with warm 3000K glow.';
    } else if (p.id === 'p32') {
      nameEn = 'Black Mirror & Vanity Bar Light (3-CCT)';
      descEn = 'Moisture-resistant matte black vanity sconce with 3 switchable light temperatures for mirrors.';
    } else if (p.id === 'p33') {
      nameEn = 'Rose-Gold Mirror & Vanity Bar Light (3-CCT)';
      descEn = 'Corrosion-resistant brushed gold vanity mirror bar light with 3 selectable color temperatures.';
    } else if (p.id === 'p34') {
      nameEn = 'Architectural Black Frame Dual-Rod Wall Sconce';
      descEn = 'Framed matte black architectural wall fixture housing dual linear light rods with 3-CCT control.';
    } else if (p.id === 'p35') {
      nameEn = 'Modern Black Wall Sconce with Opal Globe';
      descEn = 'Geometric matte black rods paired with an opal glass diffuser sphere and 3-CCT LED.';
    } else if (p.id === 'p36') {
      nameEn = 'Sculpted White Feather Wall Sconce - Medium';
      descEn = 'Artistic feather relief sconce with gold accent throwing a warm indirect halo across feature walls.';
    }
  } else if (p.cat === 'إنارة خارجية') {
    catEn = 'Outdoor Lighting';
    if (p.id === 'p30') {
      nameEn = 'Outdoor Islamic Geometric LED Wall Light';
      descEn = 'Weather-resistant aluminum exterior wall sconce featuring laser-cut geometric patterns and warm 3000K glow.';
    }
  } else if (p.cat === 'أباجورات') {
    catEn = 'Lamps & Luminaires';
    if (p.id === 'p16') {
      nameEn = 'Classic Floor Standing Lamp with Linen Shade';
      descEn = 'Chrome standing lamp with natural tailored linen shade for intimate living room reading.';
    } else if (p.id === 'p17') {
      nameEn = 'Curved Modern Table Lamp with Linen Shade';
      descEn = 'Artistic curved bedside and console lamp with crystal collar accent.';
    } else if (p.id === 'p37') {
      nameEn = 'Cordless Rechargeable Table Lamp - White (3-CCT)';
      descEn = 'Portable touch-dimmable aluminum table lamp with rechargeable battery and 3 color temperatures.';
    } else if (p.id === 'p38') {
      nameEn = 'Cordless Rechargeable Table Lamp - Black (3-CCT)';
      descEn = 'Sleek matte black wireless rechargeable table lamp with 3-stage touch color temperature control.';
    }
  } else if (p.cat === 'سبوت وإضاءة موجهة') {
    catEn = 'Architectural Spotlights';
    if (p.id === 'p18') {
      nameEn = 'Anti-Glare Deep Recessed Downlight 10W (Black)';
      descEn = 'Deep baffle optic hiding the light source directly from sight with 700 lumens.';
    } else if (p.id === 'p19') {
      nameEn = 'Anti-Glare Recessed Downlight 7W (White)';
      descEn = 'Discreet 7W downlight offering 455 lumens of comfortable natural illumination.';
    }
  } else if (p.cat === 'مفاتيح وأفياش') {
    catEn = 'Switches & Outlets';
    if (p.id === 'p20') {
      nameEn = '4-Gang Modern Brushed Silver Wall Switch';
      descEn = 'Frameless brushed silver plate with subtle LED location indicator.';
    } else if (p.id === 'p21') {
      nameEn = '1-Gang Modern Brushed Silver Wall Switch';
      descEn = 'Single gang scratch-resistant switch plate with tactile feedback.';
    } else if (p.id === 'p22') {
      nameEn = '13A Switched Socket with Indicator (Silver)';
      descEn = 'Safety shuttered 13A wall socket with switch and red pilot indicator.';
    } else if (p.id === 'p23') {
      nameEn = 'Rotary Fan / Dimmer Control Switch (Silver)';
      descEn = 'Smooth rotary controller for ceiling fan speed and luminaire dimming.';
    }
  }

  return {
    ...p,
    nameEn,
    catEn,
    descEn,
    rating: 4.8 + ((p.id.charCodeAt(1) % 4) * 0.05),
    reviewsCount: 14 + (p.id.charCodeAt(1) * 3) % 40,
  };
});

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
