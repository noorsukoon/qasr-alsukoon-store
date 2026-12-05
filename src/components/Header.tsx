import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Calculator, 
  Truck, 
  Menu, 
  X, 
  Sparkles,
  PhoneCall,
  Globe
} from 'lucide-react';
import { ViewMode } from '../types';
import { STORE_CONFIG } from '../data/config';

interface HeaderProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSearchClick: () => void;
  lang: 'ar' | 'en';
  onToggleLang: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartCount,
  cartTotal,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onSearchClick,
  lang,
  onToggleLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [promoDismissed, setPromoDismissed] = useState(false);

  const isAr = lang === 'ar';

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0d0f14]/95 backdrop-blur-md border-b border-white/10 transition-colors">
      {/* Promotional Top Bar */}
      {!promoDismissed && (
        <div className="bg-gradient-to-r from-[#1c160c] via-[#2a2012] to-[#1c160c] border-b border-[#c9a86a]/20 px-4 py-2 text-xs text-[#e8cfa1] flex items-center justify-between">
          <div className="mx-auto flex items-center gap-2 font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#c9a86a] shrink-0" />
            <span>
              {isAr
                ? 'شحن مجاني لكافة مدن المملكة للطلبات فوق 499 ر.س · ضمان سنتين من الوكيل المعتمد'
                : 'Free shipping across KSA on orders above 499 SAR · 2-Year Authorized Dealer Warranty'}
            </span>
          </div>
          <button
            onClick={() => setPromoDismissed(true)}
            className="text-white/60 hover:text-white p-1 text-sm leading-none shrink-0"
            aria-label="Dismiss banner"
          >
            ×
          </button>
        </div>
      )}

      {/* Main 3-Zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-right group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#c9a86a] to-[#8c6c2e] p-0.5 shadow-lg shadow-[#c9a86a]/15 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0d0f14] rounded-[7px] flex items-center justify-center">
                <span className="font-serif text-lg font-bold text-[#c9a86a]">ن</span>
              </div>
            </div>
            <div>
              <span className="text-xl md:text-2xl font-bold tracking-tight text-white block font-serif">
                {isAr ? STORE_CONFIG.nameAr : STORE_CONFIG.nameEn}
              </span>
              <span className="text-[11px] text-[#c9a86a] tracking-widest uppercase block -mt-1 font-medium">
                {isAr ? STORE_CONFIG.taglineAr : STORE_CONFIG.taglineEn}
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Navigation Links (single line, no wrap) */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/80">
          <button
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap transition-colors hover:text-[#c9a86a] ${
              currentView === 'home' ? 'text-[#c9a86a] font-bold' : ''
            }`}
          >
            {isAr ? 'الرئيسية' : 'Home'}
          </button>
          <button
            onClick={() => onNavigate('catalog')}
            className={`whitespace-nowrap transition-colors hover:text-[#c9a86a] ${
              currentView === 'catalog' ? 'text-[#c9a86a] font-bold' : ''
            }`}
          >
            {isAr ? 'المتجر والكتالوج' : 'Catalog & Store'}
          </button>
          <button
            onClick={() => onNavigate('calculator')}
            className={`whitespace-nowrap transition-colors hover:text-[#c9a86a] flex items-center gap-1.5 ${
              currentView === 'calculator' ? 'text-[#c9a86a] font-bold' : ''
            }`}
          >
            <Calculator className="w-4 h-4 text-[#c9a86a]" />
            <span>{isAr ? 'حاسبة الإنارة' : 'Lighting Calculator'}</span>
          </button>
          <button
            onClick={() => onNavigate('tracking')}
            className={`whitespace-nowrap transition-colors hover:text-[#c9a86a] flex items-center gap-1.5 ${
              currentView === 'tracking' ? 'text-[#c9a86a] font-bold' : ''
            }`}
          >
            <Truck className="w-4 h-4 text-[#c9a86a]" />
            <span>{isAr ? 'تتبع الشحنة' : 'Track Order'}</span>
          </button>
          <button
            onClick={() => onNavigate('about')}
            className={`whitespace-nowrap transition-colors hover:text-[#c9a86a] ${
              currentView === 'about' ? 'text-[#c9a86a] font-bold' : ''
            }`}
          >
            {isAr ? 'الضمان وعن سكون' : 'About & Warranty'}
          </button>
        </nav>

        {/* Zone 3: Functional Interactive Actions */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Search Trigger */}
          <button
            onClick={onSearchClick}
            className="p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#c9a86a]"
            title={isAr ? 'بحث في المنتجات' : 'Search products'}
            aria-label="Search products"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#c9a86a]"
            title={isAr ? 'المفضلة' : 'Wishlist'}
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#c9a86a] text-black text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Language Toggle */}
          <button
            onClick={onToggleLang}
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold text-white/70 hover:text-white hover:bg-white/5 border border-white/10 transition-colors"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#c9a86a]" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          {/* Primary Action: Shopping Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2.5 px-4 py-2.5 bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-[#0d0f14] font-bold text-xs sm:text-sm rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#c9a86a]/20"
            aria-label="View Cart"
          >
            <ShoppingBag className="w-4 h-4 text-[#0d0f14]" />
            <span className="hidden sm:inline whitespace-nowrap">
              {isAr ? 'السلة' : 'Cart'}
            </span>
            <span className="w-5 h-5 rounded-full bg-[#0d0f14] text-[#c9a86a] text-xs font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
            {cartTotal > 0 && (
              <span className="hidden md:inline text-xs font-mono tabular-nums border-s border-[#0d0f14]/20 ps-2">
                {cartTotal} {isAr ? 'ر.س' : 'SAR'}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-white focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#12151c] border-b border-white/10 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-start py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
              currentView === 'home' ? 'bg-[#c9a86a]/10 text-[#c9a86a]' : 'text-white/80 hover:bg-white/5'
            }`}
          >
            {isAr ? 'الرئيسية' : 'Home'}
          </button>
          <button
            onClick={() => {
              onNavigate('catalog');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-start py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
              currentView === 'catalog' ? 'bg-[#c9a86a]/10 text-[#c9a86a]' : 'text-white/80 hover:bg-white/5'
            }`}
          >
            {isAr ? 'المتجر والكتالوج الكامل' : 'Catalog & Products'}
          </button>
          <button
            onClick={() => {
              onNavigate('calculator');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-start py-2.5 px-3 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
              currentView === 'calculator' ? 'bg-[#c9a86a]/10 text-[#c9a86a]' : 'text-white/80 hover:bg-white/5'
            }`}
          >
            <Calculator className="w-4 h-4 text-[#c9a86a]" />
            <span>{isAr ? 'حاسبة الإنارة والمساحة' : 'Lighting Calculator'}</span>
          </button>
          <button
            onClick={() => {
              onNavigate('tracking');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-start py-2.5 px-3 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
              currentView === 'tracking' ? 'bg-[#c9a86a]/10 text-[#c9a86a]' : 'text-white/80 hover:bg-white/5'
            }`}
          >
            <Truck className="w-4 h-4 text-[#c9a86a]" />
            <span>{isAr ? 'تتبع الشحنة وطلبك' : 'Track Order'}</span>
          </button>
          <button
            onClick={() => {
              onNavigate('about');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-start py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
              currentView === 'about' ? 'bg-[#c9a86a]/10 text-[#c9a86a]' : 'text-white/80 hover:bg-white/5'
            }`}
          >
            {isAr ? 'عن نور سكون والضمان' : 'About & Warranty'}
          </button>
          <div className="pt-3 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={() => {
                onToggleLang();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-xs text-white/70 hover:text-white"
            >
              <Globe className="w-4 h-4 text-[#c9a86a]" />
              <span>{isAr ? 'English Language' : 'اللغة العربية'}</span>
            </button>
            <a
              href={STORE_CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#c9a86a] font-mono"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span dir="ltr">{STORE_CONFIG.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
