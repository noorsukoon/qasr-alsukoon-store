export interface PackOption {
  qty: number;
  price: number;
  oldPrice?: number;
  labelAr: string;
  labelEn: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  nameEn?: string;
  cat: string;
  catEn?: string;
  sub: string;
  price: number;
  old: number;
  color: string;
  img: string;
  images?: string[];
  specsImg?: string;
  desc: string;
  descEn?: string;
  size: string;
  watt: string;
  temp: string;
  material: string;
  warranty?: string;
  best?: boolean;
  badge?: string;
  fresh?: boolean;
  rating?: number;
  reviewsCount?: number;
  wholesaleOnly?: boolean;
  packOptions?: PackOption[];
  hidden?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedPack?: PackOption;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  customer: {
    name: string;
    phone: string;
    city: string;
    address: string;
    notes?: string;
  };
  paymentMethod: 'cod' | 'card' | 'applepay' | 'tamara';
  subtotal: number;
  discount: number;
  shipping: number;
  vat: number;
  total: number;
  status: 'confirmed' | 'processing' | 'shipped' | 'delivered';
  trackingNumber: string;
}

export type ViewMode = 'home' | 'catalog' | 'calculator' | 'tracking' | 'about' | 'wishlist';

export interface FilterState {
  category: string;
  subcategory: string;
  color: string;
  search: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'discount';
  maxPrice: number;
}

export interface StoreStatItem {
  value: string;
  labelAr: string;
  labelEn?: string;
}

export interface StoreTextPair {
  titleAr: string;
  descAr: string;
  titleEn?: string;
  descEn?: string;
}

export interface StoreSettings {
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  logo: string;
  logoTaglineAr: string;
  logoEst: string;
  whatsappRaw: string;
  whatsappDisplay: string;
  whatsappLink: string;
  email: string;
  secondaryEmail: string;
  locationAr: string;
  locationEn: string;
  cr: string;
  vat: string;

  // Shipping & Promo Bar
  freeShippingThreshold: number;
  shippingFee: number;
  showPromoBar: boolean;
  promoTextAr: string;
  promoTextEn: string;
  freeShippingUnlockedAr: string;
  freeShippingProductNoteAr: string;
  productStockTextAr: string;
  defaultWarrantyAr: string;
  productAlloyNoteAr: string;
  vatLabelAr: string;

  // Hero & Trust Strip
  heroKickerAr: string;
  heroTitlePrefixAr: string;
  heroTitleHighlightAr: string;
  heroTitleSuffixAr: string;
  heroSubtitleAr: string;
  heroStats: StoreStatItem[];
  trustStripItems: StoreTextPair[];

  // About & Warranty Policies
  aboutTitleAr: string;
  aboutParagraph1Ar: string;
  aboutParagraph2Ar: string;
  warrantyTitleAr: string;
  warrantySubtitleAr: string;
  warrantyPolicies: StoreTextPair[];

  // Footer & Custom Notes
  footerBioAr: string;
  footerVerifiedTextAr: string;
  footerGuarantees: string[];
  footerCopyrightAr: string;
  customNoticeAr: string;
}
