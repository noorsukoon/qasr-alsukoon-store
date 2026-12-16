import React, { useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  X, 
  RotateCcw,
  Check
} from 'lucide-react';
import { Product, FilterState, StoreSettings } from '../types';
import { CATEGORIES } from '../data/products';
import { STORE_CONFIG } from '../data/config';

interface CatalogProps {
  products: Product[];
  filterState: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (id: string) => boolean;
  lang: 'ar' | 'en';
  settings?: StoreSettings;
}

const COLORS = [
  { id: 'all', nameAr: 'كل الألوان', nameEn: 'All Colors', hex: 'transparent' },
  { id: 'ذهبي', nameAr: 'ذهبي', nameEn: 'Gold', hex: '#c9a86a' },
  { id: 'أسود', nameAr: 'أسود', nameEn: 'Black', hex: '#202020' },
  { id: 'أبيض', nameAr: 'أبيض', nameEn: 'White', hex: '#ffffff' },
  { id: 'فضي', nameAr: 'فضي', nameEn: 'Silver', hex: '#b0b5bc' },
];

export const Catalog: React.FC<CatalogProps> = ({
  products,
  filterState,
  onFilterChange,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  lang,
  settings,
}) => {
  const isAr = lang === 'ar';
  const cfg = settings || STORE_CONFIG;

  const activeCategory = CATEGORIES.some((c) => c.id === filterState.category)
    ? filterState.category
    : CATEGORIES[0].id;

  // Compute available subcategories for selected category
  const subcategories = useMemo(() => {
    const subs = new Set<string>();
    products.forEach((p) => {
      if (p.cat === activeCategory && p.sub) {
        subs.add(p.sub);
      }
    });
    return Array.from(subs);
  }, [activeCategory, products]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Strict section category filter
        if (p.cat !== activeCategory) {
          return false;
        }
        // Subcategory filter
        if (filterState.subcategory && p.sub !== filterState.subcategory) {
          return false;
        }
        // Color filter
        if (filterState.color !== 'all' && p.color !== filterState.color) {
          return false;
        }
        // Price filter
        if (p.price > filterState.maxPrice) {
          return false;
        }
        // Search term
        if (filterState.search.trim()) {
          const q = filterState.search.toLowerCase().trim();
          const matchName = p.name.toLowerCase().includes(q) || (p.nameEn && p.nameEn.toLowerCase().includes(q));
          const matchCode = p.code.toLowerCase().includes(q);
          const matchDesc = p.desc.toLowerCase().includes(q) || (p.descEn && p.descEn.toLowerCase().includes(q));
          const matchCat = p.cat.toLowerCase().includes(q) || (p.catEn && p.catEn.toLowerCase().includes(q));
          if (!matchName && !matchCode && !matchDesc && !matchCat) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (filterState.sortBy === 'price-asc') return a.price - b.price;
        if (filterState.sortBy === 'price-desc') return b.price - a.price;
        if (filterState.sortBy === 'discount') {
          const discA = a.old - a.price;
          const discB = b.old - b.price;
          return discB - discA;
        }
        // Default: featured / best
        if (a.best && !b.best) return -1;
        if (!a.best && b.best) return 1;
        return 0;
      });
      }, [products, filterState, activeCategory]);

  const resetFilters = () => {
    onFilterChange({
      category: activeCategory,
      subcategory: '',
      color: 'all',
      search: '',
      sortBy: 'featured',
      maxPrice: 1500,
    });
  };

  return (
    <section id="catalog-section" className="py-12 bg-[#0c0d10] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-1 text-start">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#c9a86a]">
              {isAr ? 'كتالوج متجر نور سكون' : 'Noor Sukoon Store Catalog'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white tracking-tight">
              {isAr ? 'استكشف روائع الإنارة المعمارية' : 'Curated Architectural Luminaires'}
            </h2>
          </div>

          {/* Search Input Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              value={filterState.search}
              onChange={(e) => onFilterChange({ search: e.target.value })}
              placeholder={isAr ? 'بحث بالاسم، الكود، أو الخامة...' : 'Search by name, SKU, material...'}
              className="w-full bg-[#14161c] border border-white/10 rounded-lg ps-9 pe-9 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#c9a86a] transition-colors"
            />
            {filterState.search && (
              <button
                onClick={() => onFilterChange({ search: '' })}
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs (Segmented Button Controls) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onFilterChange({ category: cat.id, subcategory: '' })}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                    : 'bg-[#14161c] text-white/70 hover:text-white hover:bg-[#1a1e27] border border-white/5'
                }`}
              >
                {isAr ? cat.nameAr : cat.nameEn}
              </button>
            );
          })}
        </div>

        {/* Subcategories (scoped to active section) */}
        {subcategories.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto text-xs py-1">
            <span className="text-white/40 font-medium whitespace-nowrap">
              {isAr ? 'التصنيف الفرعي:' : 'Subcategory:'}
            </span>
            <button
              onClick={() => onFilterChange({ subcategory: '' })}
              className={`px-3 py-1 rounded-md whitespace-nowrap transition-colors ${
                !filterState.subcategory
                  ? 'bg-white/15 text-white font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {isAr ? 'جميع منتجات القسم' : 'All in Section'}
            </button>
            {subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => onFilterChange({ subcategory: sub })}
                className={`px-3 py-1 rounded-md transition-colors ${
                  filterState.subcategory === sub
                    ? 'bg-[#c9a86a]/20 text-[#c9a86a] border border-[#c9a86a]/40 font-bold'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Filters & Sorting Bar */}
        <div className="bg-[#12151c] border border-white/10 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          {/* Colors Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/50">{isAr ? 'اللون:' : 'Color:'}</span>
            <div className="flex items-center gap-1.5">
              {COLORS.map((c) => {
                const isSelected = filterState.color === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => onFilterChange({ color: c.id })}
                    title={isAr ? c.nameAr : c.nameEn}
                    className={`h-7 px-2.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all border ${
                      isSelected
                        ? 'border-[#c9a86a] bg-[#c9a86a]/15 text-[#e9d5ab]'
                        : 'border-white/10 text-white/60 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {c.hex !== 'transparent' && (
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/30 shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                    )}
                    <span>{isAr ? c.nameAr : c.nameEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-white/50" />
              <span className="text-xs text-white/50">{isAr ? 'ترتيب:' : 'Sort:'}</span>
              <select
                value={filterState.sortBy}
                onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
                className="bg-[#191c25] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#c9a86a]"
              >
                <option value="featured">{isAr ? 'المميز والمقترح' : 'Featured'}</option>
                <option value="price-asc">{isAr ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                <option value="price-desc">{isAr ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                <option value="discount">{isAr ? 'أكبر نسبة توفير' : 'Biggest Discount'}</option>
              </select>
            </div>

            {/* Results count & reset */}
            <span className="text-xs text-white/40 tabular-nums">
              ({filteredProducts.length} {isAr ? 'منتج' : 'items'})
            </span>

            {(filterState.subcategory ||
              filterState.color !== 'all' ||
              filterState.search ||
              filterState.sortBy !== 'featured') && (
              <button
                onClick={resetFilters}
                className="text-xs text-[#c9a86a] hover:underline flex items-center gap-1 ms-2"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#12151c] rounded-2xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-full bg-white/5 text-[#c9a86a] mx-auto flex items-center justify-center">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">
              {isAr ? 'لم يتم العثور على منتجات مطابقة' : 'No matching products found'}
            </h3>
            <p className="text-sm text-white/60 max-w-md mx-auto">
              {isAr
                ? 'جرّب تغيير كلمات البحث أو مسح الفلاتر المختارة لاستعراض باقي منتجات هذا القسم.'
                : 'Try adjusting your search criteria or reset filters to view all items in this section.'}
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-[#c9a86a] text-black text-xs font-bold rounded-lg hover:brightness-110 transition-all inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'عرض جميع منتجات القسم' : 'Show All in Section'}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => {
              const favorite = isWishlisted(product.id);
              const discount = Number((product.old - product.price).toFixed(2));

              return (
                <div
                  key={product.id}
                  className="group relative bg-[#14161c] rounded-xl overflow-hidden border border-white/10 hover:border-[#c9a86a]/40 transition-all duration-300 flex flex-col hover:-translate-y-1 shadow-lg shadow-black/40"
                >
                  {/* Lead with Imagery (65-75% visual dominance) */}
                  <div
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] bg-[#0c0d10] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.img}
                      alt={isAr ? product.name : product.nameEn || product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Gradient scrim at bottom */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#14161c] to-transparent opacity-80" />

                    {/* Favorite Heart Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className={`absolute top-3 end-3 p-2 rounded-full backdrop-blur-md transition-all ${
                        favorite
                          ? 'bg-rose-500/90 text-white shadow-md shadow-rose-500/30'
                          : 'bg-black/50 text-white/70 hover:text-white hover:bg-black/80'
                      }`}
                      aria-label="Favorite"
                    >
                      <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
                    </button>

                    {/* Subtle singular text tag (no pill badges cluster) */}
                    {product.badge && (
                      <div className="absolute top-3 start-3 bg-[#c9a86a] text-black text-[10px] font-bold px-2 py-0.5 rounded shadow">
                        {product.badge}
                      </div>
                    )}

                    {/* Discount indication */}
                    {discount > 0 && !product.badge && (
                      <div className="absolute top-3 start-3 bg-black/70 backdrop-blur-md text-[#e9d5ab] text-[10px] font-mono px-2 py-0.5 rounded border border-white/10 tabular-nums">
                        {isAr ? `وفر ${discount} ر.س` : `Save ${discount} SAR`}
                      </div>
                    )}
                  </div>

                  {/* Clean Content Area */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-start">
                    <div>
                      {/* Quiet 1-line text kicker */}
                      <div className="flex items-center justify-between text-xs text-white/50 mb-1.5 font-medium">
                        <span>{isAr ? product.cat : product.catEn}</span>
                        <span className="font-mono">{product.code}</span>
                      </div>

                      {/* Product Title */}
                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="text-base font-bold text-white group-hover:text-[#c9a86a] transition-colors cursor-pointer line-clamp-1"
                      >
                        {isAr ? product.name : product.nameEn}
                      </h3>

                      {/* Quiet specs preview */}
                      <div className="flex items-center gap-2 text-xs text-white/60 mt-2">
                        <span>{product.watt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.temp}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.material.split(' ')[0]}</span>
                      </div>
                    </div>

                    {/* Price and Action Buttons */}
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-bold font-mono text-[#c9a86a] tabular-nums">
                            {product.packOptions && product.packOptions.length > 0
                              ? product.packOptions[0].price
                              : product.price}{' '}
                            {isAr ? 'ر.س' : 'SAR'}
                          </span>
                          {product.old > product.price && (
                            <span className="text-xs font-mono text-white/40 line-through tabular-nums">
                              {product.old}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-white/40 block">
                          {product.packOptions && product.packOptions.length > 0
                            ? isAr
                              ? `سعر ${product.packOptions[0].labelAr} · شامل الضريبة`
                              : `${product.packOptions[0].labelEn} · VAT incl.`
                            : isAr
                            ? cfg.vatLabelAr
                            : 'VAT inclusive'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs font-medium rounded-lg transition-colors border border-white/10 whitespace-nowrap"
                        >
                          {isAr ? 'التفاصيل' : 'Details'}
                        </button>

                        {product.packOptions && product.packOptions.length > 0 ? (
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="px-3 py-2 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-lg transition-all active:scale-95 flex items-center gap-1.5 shadow shadow-[#c9a86a]/15 whitespace-nowrap"
                            title={isAr ? 'اختر الباقة (50 أو 100)' : 'Select pack (50 or 100)'}
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>{isAr ? 'اختر 50 / 100' : '50 / 100'}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(product)}
                            className="px-3.5 py-2 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-lg transition-all active:scale-95 flex items-center gap-1.5 shadow shadow-[#c9a86a]/15 whitespace-nowrap"
                            title={isAr ? 'أضف للسلة' : 'Add to cart'}
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>{isAr ? 'أضف' : 'Add'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
