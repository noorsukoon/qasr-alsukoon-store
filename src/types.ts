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
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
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
