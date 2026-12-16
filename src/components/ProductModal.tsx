import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  X,
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  Star,
  Plus,
  Minus,
  MessageCircle,
  Sparkles,
  Check,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from 'lucide-react';
import { Product, Review, PackOption, StoreSettings } from '../types';
import { STORE_CONFIG } from '../data/config';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, selectedPack?: PackOption) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
  relatedProducts: Product[];
  onSelectRelated: (product: Product) => void;
  lang: 'ar' | 'en';
  settings?: StoreSettings;
}

const RATING_LABELS_AR: Record<number, string> = {
  1: 'غير مرضٍ',
  2: 'مقبول',
  3: 'جيد',
  4: 'جيد جداً',
  5: 'ممتاز',
};

const RATING_LABELS_EN: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  reviews,
  onAddReview,
  relatedProducts,
  onSelectRelated,
  lang,
  settings,
}) => {
  const isAr = lang === 'ar';
  const cfg = settings || STORE_CONFIG;
  const isSpotlight = product?.cat === 'سبوت وإضاءة موجهة' || Boolean(product?.wholesaleOnly);
  const [selectedPack, setSelectedPack] = useState<PackOption | undefined>(() => {
    return product?.packOptions && product.packOptions.length > 0 ? product.packOptions[0] : undefined;
  });
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');
  const [addedToast, setAddedToast] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Review form states
  const [authorName, setAuthorName] = useState('');
  const [authorCity, setAuthorCity] = useState('');
  const [ratingVal, setRatingVal] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [commentText, setCommentText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const tabsRef = useRef<HTMLDivElement>(null);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    return Array.from(new Set([...(product.images || []), product.img].filter(Boolean)));
  }, [product]);

  useEffect(() => {
    setActiveImgIndex(0);
    setQuantity(1);
    setLightboxOpen(false);
    setAddedToast(false);
    setReviewSubmitted(false);
    if (product?.packOptions && product.packOptions.length > 0) {
      setSelectedPack(product.packOptions[0]);
    } else {
      setSelectedPack(undefined);
    }
  }, [product?.id]);

  const handlePrevImg = useCallback(() => {
    if (galleryImages.length <= 1) return;
    setActiveImgIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  const handleNextImg = useCallback(() => {
    if (galleryImages.length <= 1) return;
    setActiveImgIndex((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
        return;
      }
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        if (isAr) handlePrevImg();
        else handleNextImg();
      } else if (e.key === 'ArrowLeft') {
        if (isAr) handleNextImg();
        else handlePrevImg();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, lightboxOpen, isAr, handlePrevImg, handleNextImg, onClose]);

  if (!product) return null;

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const hasWrittenReviews = productReviews.length > 0;
  const averageRating = hasWrittenReviews
    ? Number(
        (
          productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
        ).toFixed(1)
      )
    : 0;

  const displayedStarCount = Math.round(averageRating);
  const currentImg = galleryImages[activeImgIndex] || product.img;
  const activePrice = selectedPack ? selectedPack.price : product.price;
  const activeOldPrice = selectedPack ? (selectedPack.oldPrice || 0) : product.old;
  const discount = activeOldPrice > activePrice ? activeOldPrice - activePrice : 0;
  const activeRatingValue = hoverRating ?? ratingVal;
  const activeRatingLabel = isAr
    ? RATING_LABELS_AR[activeRatingValue]
    : RATING_LABELS_EN[activeRatingValue];

  const handleJumpToReviews = () => {
    setActiveTab('reviews');
    setTimeout(() => {
      tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedPack);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentText.trim()) return;
    onAddReview({
      productId: product.id,
      author: authorName.trim(),
      city: authorCity.trim() || (isAr ? 'المملكة' : 'Saudi Arabia'),
      rating: ratingVal,
      comment: commentText.trim(),
    });
    setAuthorName('');
    setAuthorCity('');
    setCommentText('');
    setRatingVal(5);
    setHoverRating(null);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3500);
  };

  const whatsappMessage = encodeURIComponent(
    isAr
      ? `السلام عليكم، أود الاستفسار والطلب لمنتج:\n• ${product.name} (${product.code})\n${selectedPack ? `• الباقة: ${selectedPack.labelAr} بسعر ${selectedPack.price} ر.س\n` : `• السعر: ${product.price} ر.س\n`}• الكمية المطلوبة: ${quantity} ${isSpotlight ? 'كرتون' : 'قطعة'}`
      : `Hello, I would like to order:\n• ${product.nameEn || product.name} (${product.code})\n${selectedPack ? `• Pack: ${selectedPack.labelEn} (${selectedPack.price} SAR)\n` : `• Price: ${product.price} SAR\n`}• Quantity: ${quantity} ${isSpotlight ? 'packs' : 'units'}`
  );

  return (
    <>
      <div
        className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-4xl bg-[#12151c] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-start my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 end-4 z-20 p-2 rounded-full bg-black/60 text-white/70 hover:text-white hover:bg-black transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
            {/* Product Image Gallery Column (5 cols) */}
            <div className="md:col-span-5 bg-[#0a0b0e] p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-e border-white/10">
              <div>
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[#14161c] border border-white/10 group">
                  <img
                    src={currentImg}
                    alt={isAr ? product.name : product.nameEn || product.name}
                    referrerPolicy="no-referrer"
                    onClick={() => setLightboxOpen(true)}
                    className="w-full h-full object-cover object-center transition-all duration-300 cursor-zoom-in group-hover:scale-[1.02]"
                  />

                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-3 start-3 bg-[#c9a86a] text-black text-xs font-bold px-2.5 py-1 rounded shadow pointer-events-none">
                      {product.badge}
                    </div>
                  )}

                  {/* Image counter badge */}
                  {galleryImages.length > 1 && (
                    <div className="absolute bottom-3 start-3 bg-black/70 backdrop-blur-md text-white/90 text-[11px] font-mono px-2.5 py-1 rounded-md border border-white/10 tabular-nums pointer-events-none">
                      {activeImgIndex + 1} / {galleryImages.length}
                    </div>
                  )}

                  {/* Zoom button */}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="absolute bottom-3 end-3 p-2 rounded-lg bg-black/70 backdrop-blur-md text-white/80 hover:text-white hover:bg-black/90 border border-white/10 transition-colors"
                    aria-label={isAr ? 'تكبير الصورة' : 'Zoom image'}
                    title={isAr ? 'تكبير الصورة' : 'Zoom image'}
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>

                  {/* Previous / Next Navigation Arrows */}
                  {galleryImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrevImg();
                        }}
                        className="absolute start-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-[#c9a86a] text-white hover:text-black border border-white/15 flex items-center justify-center transition-all backdrop-blur-sm"
                        aria-label={isAr ? 'الصورة السابقة' : 'Previous image'}
                      >
                        {isAr ? (
                          <ChevronRight className="w-4 h-4" />
                        ) : (
                          <ChevronLeft className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNextImg();
                        }}
                        className="absolute end-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-[#c9a86a] text-white hover:text-black border border-white/15 flex items-center justify-center transition-all backdrop-blur-sm"
                        aria-label={isAr ? 'الصورة التالية' : 'Next image'}
                      >
                        {isAr ? (
                          <ChevronLeft className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    </>
                  )}
                </div>

                {/* Interactive Gallery Thumbnails */}
                {galleryImages.length > 1 && (
                  <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {galleryImages.map((imgSrc, i) => {
                      const isActive = i === activeImgIndex;
                      return (
                        <button
                          key={imgSrc}
                          type="button"
                          onClick={() => setActiveImgIndex(i)}
                          className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                            isActive
                              ? 'border-[#c9a86a] ring-2 ring-[#c9a86a]/30 opacity-100'
                              : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                          }`}
                          aria-label={isAr ? `عرض الصورة ${i + 1}` : `View image ${i + 1}`}
                        >
                          <img
                            src={imgSrc}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Quick Guarantees bar */}
              <div className="mt-6 pt-4 border-t border-white/10 space-y-2.5 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#c9a86a] shrink-0" />
                  <span>
                    {isAr
                      ? product.warranty
                        ? `الضمان: ${product.warranty}`
                        : cfg.defaultWarrantyAr
                      : '2-Year authorized dealer warranty'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#c9a86a] shrink-0" />
                  <span>{isAr ? cfg.freeShippingProductNoteAr : `Free shipping on orders > ${cfg.freeShippingThreshold} SAR`}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#c9a86a] shrink-0" />
                  <span>{isAr ? cfg.productAlloyNoteAr : 'Pure crystal & rustproof alloy'}</span>
                </div>
              </div>
            </div>

            {/* Contiguous Purchase Module Column (7 cols) */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Category & Code kicker */}
                <div className="flex items-center justify-between text-xs text-white/50 pe-8">
                  <div className="flex items-center gap-2">
                    <span>{isAr ? product.cat : product.catEn}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.sub}</span>
                  </div>
                  <span className="font-mono bg-white/5 px-2 py-0.5 rounded text-[#e9d5ab]">
                    {product.code}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white tracking-tight">
                  {isAr ? product.name : product.nameEn}
                </h2>

                {/* Interactive 5-Star Rating Summary Row */}
                <button
                  type="button"
                  onClick={handleJumpToReviews}
                  className="inline-flex items-center gap-2.5 text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 transition-colors group"
                >
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          hasWrittenReviews && s <= displayedStarCount
                            ? 'fill-current'
                            : 'text-white/25'
                        }`}
                      />
                    ))}
                  </div>
                  {hasWrittenReviews ? (
                    <span className="text-white font-semibold tabular-nums">
                      {averageRating}
                      <span className="text-white/50 font-normal ms-1.5">
                        ({productReviews.length} {isAr ? 'تقييم' : 'reviews'})
                      </span>
                    </span>
                  ) : (
                    <span className="text-white/70">
                      {isAr ? 'لا توجد تقييمات بعد' : 'No reviews yet'}
                    </span>
                  )}
                  <span className="text-[#c9a86a] group-hover:underline font-medium">
                    · {isAr ? 'أضف تقييمك' : 'Write a review'}
                  </span>
                </button>

                {/* Price & Discount */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="text-3xl font-bold font-mono text-[#c9a86a] tabular-nums">
                      {activePrice} {isAr ? 'ر.س' : 'SAR'}
                    </span>
                    {selectedPack && (
                      <span className="text-xs font-semibold text-[#e9d5ab] bg-[#c9a86a]/15 px-2.5 py-0.5 rounded border border-[#c9a86a]/30">
                        {isAr ? selectedPack.labelAr : selectedPack.labelEn}
                      </span>
                    )}
                    {activeOldPrice > activePrice && (
                      <>
                        <span className="text-sm font-mono text-white/40 line-through tabular-nums">
                          {activeOldPrice} {isAr ? 'ر.س' : 'SAR'}
                        </span>
                        <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          {isAr ? `وفرت ${Number(discount.toFixed(2))} ر.س` : `Saved ${Number(discount.toFixed(2))} SAR`}
                        </span>
                      </>
                    )}
                  </div>
                  {isSpotlight && (
                    <p className="text-[11px] text-amber-300/90 font-medium">
                      {isAr
                        ? 'تنبيه: هذا الصنف متاح للبيع بالكرتون فقط (50 أو 100 حبة) ولا يباع بالحبة المفردة.'
                        : 'Wholesale packs only (50 or 100 units per carton) — single unit sale not available.'}
                    </p>
                  )}
                </div>

                {/* Wholesale Pack Selector (50 / 100) */}
                {product.packOptions && product.packOptions.length > 0 && (
                  <div className="bg-[#181b24] border border-[#c9a86a]/30 rounded-xl p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#e9d5ab]">
                        {isAr ? 'اختر حجم الكرتون / الباقة:' : 'Select Carton / Pack Size:'}
                      </span>
                      <span className="text-[11px] text-white/50">
                        {isAr ? 'البيع بالكمية (50 أو 100)' : 'Bulk Pack (50 or 100)'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {product.packOptions.map((pack) => {
                        const isSelected = selectedPack?.qty === pack.qty;
                        return (
                          <button
                            key={pack.qty}
                            type="button"
                            onClick={() => setSelectedPack(pack)}
                            className={`p-3 rounded-lg border text-start transition-all ${
                              isSelected
                                ? 'bg-[#c9a86a]/15 border-[#c9a86a] ring-1 ring-[#c9a86a]/50'
                                : 'bg-[#0f1118] border-white/10 hover:border-white/30'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className={`text-xs font-bold ${isSelected ? 'text-[#e9d5ab]' : 'text-white'}`}>
                                {isAr ? pack.labelAr : pack.labelEn}
                              </span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#c9a86a] shrink-0" />}
                            </div>
                            <div className="mt-1 flex items-baseline gap-2">
                              <span className="text-sm font-mono font-bold text-[#c9a86a] tabular-nums">
                                {pack.price} {isAr ? 'ر.س' : 'SAR'}
                              </span>
                              {pack.oldPrice && pack.oldPrice > pack.price && (
                                <span className="text-[10px] font-mono text-white/40 line-through tabular-nums">
                                  {pack.oldPrice}
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Description */}
                <p className="text-sm text-white/70 leading-relaxed">
                  {isAr ? product.desc : product.descEn}
                </p>

                {/* Stock status indicator */}
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>{isAr ? cfg.productStockTextAr : 'In stock and ready for immediate dispatch'}</span>
                </div>

                {/* Specs & Reviews Tabs */}
                <div className="pt-2" ref={tabsRef}>
                  <div className="flex border-b border-white/10 gap-6 text-sm font-medium">
                    <button
                      type="button"
                      onClick={() => setActiveTab('specs')}
                      className={`pb-2.5 transition-colors border-b-2 -mb-px ${
                        activeTab === 'specs'
                          ? 'border-[#c9a86a] text-[#c9a86a]'
                          : 'border-transparent text-white/60 hover:text-white'
                      }`}
                    >
                      {isAr ? 'المواصفات الفنية' : 'Technical Specs'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('reviews')}
                      className={`pb-2.5 transition-colors border-b-2 -mb-px flex items-center gap-1.5 ${
                        activeTab === 'reviews'
                          ? 'border-[#c9a86a] text-[#c9a86a]'
                          : 'border-transparent text-white/60 hover:text-white'
                      }`}
                    >
                      <span>{isAr ? 'التقييمات والآراء' : 'Customer Reviews'}</span>
                      <span className="text-xs bg-white/10 px-1.5 py-0.2 rounded font-mono tabular-nums">
                        {productReviews.length}
                      </span>
                    </button>
                  </div>

                  {/* Tab Content */}
                  {activeTab === 'specs' ? (
                    <div className="pt-4 grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-[#181b24] p-2.5 rounded-lg border border-white/5">
                        <span className="text-white/40 block mb-0.5">{isAr ? 'المقاس والأبعاد:' : 'Dimensions:'}</span>
                        <span className="font-semibold text-white">{product.size}</span>
                      </div>
                      <div className="bg-[#181b24] p-2.5 rounded-lg border border-white/5">
                        <span className="text-white/40 block mb-0.5">{isAr ? 'القدرة الكهربائية:' : 'Wattage:'}</span>
                        <span className="font-semibold text-white">{product.watt}</span>
                      </div>
                      <div className="bg-[#181b24] p-2.5 rounded-lg border border-white/5">
                        <span className="text-white/40 block mb-0.5">{isAr ? 'درجة لون الإضاءة:' : 'Color Temp:'}</span>
                        <span className="font-semibold text-white">{product.temp}</span>
                      </div>
                      <div className="bg-[#181b24] p-2.5 rounded-lg border border-white/5">
                        <span className="text-white/40 block mb-0.5">{isAr ? 'الخامة والتشطيب:' : 'Material:'}</span>
                        <span className="font-semibold text-white">{product.material}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-4 space-y-4">
                      {/* Rating Breakdown Overview */}
                      <div className="bg-[#181b24] border border-white/10 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="text-center px-2">
                            <div className="text-2xl font-bold font-mono text-[#c9a86a] tabular-nums">
                              {hasWrittenReviews ? averageRating : '—'}
                            </div>
                            <div className="flex items-center gap-0.5 text-amber-400 justify-center mt-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3 h-3 ${
                                    hasWrittenReviews && s <= displayedStarCount
                                      ? 'fill-current'
                                      : 'text-white/20'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="text-xs text-white/70 space-y-0.5">
                            <p className="font-semibold text-white">
                              {hasWrittenReviews
                                ? isAr
                                  ? `تقييمات العملاء (${productReviews.length})`
                                  : `Customer Rating (${productReviews.length})`
                                : isAr
                                  ? 'لا توجد تقييمات مكتوبة بعد'
                                  : 'No written reviews yet'}
                            </p>
                            <p className="text-[11px] text-white/50">
                              {isAr
                                ? 'شاركنا تجربتك مع خامة المنتج وإضاءته'
                                : 'Share your experience with craftsmanship & light quality'}
                            </p>
                          </div>
                        </div>

                        {hasWrittenReviews && (
                          <div className="flex-1 max-w-[190px] space-y-1">
                            {[5, 4, 3, 2, 1].map((starLevel) => {
                              const count = productReviews.filter(
                                (r) => r.rating === starLevel
                              ).length;
                              const pct = Math.round(
                                (count / productReviews.length) * 100
                              );
                              return (
                                <div
                                  key={starLevel}
                                  className="flex items-center gap-1.5 text-[10px] text-white/60"
                                >
                                  <span className="w-3 text-center font-mono">
                                    {starLevel}
                                  </span>
                                  <Star className="w-2.5 h-2.5 text-amber-400 fill-current shrink-0" />
                                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <div
                                      className="h-full bg-amber-400 rounded-full transition-all duration-300"
                                      style={{ width: `${pct}%` }}
                                    />
                                  </div>
                                  <span className="w-4 text-end font-mono tabular-nums">
                                    {count}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Written Reviews List */}
                      {productReviews.length === 0 ? (
                        <p className="text-xs text-white/50 italic py-1">
                          {isAr
                            ? 'كن أول من يكتب تقييماً لهذه القطعة الراقية!'
                            : 'Be the first to review this piece!'}
                        </p>
                      ) : (
                        <div className="space-y-2.5 max-h-48 overflow-y-auto pe-1">
                          {productReviews.map((rev) => (
                            <div
                              key={rev.id}
                              className="bg-[#181b24] p-3 rounded-lg border border-white/5 space-y-1.5"
                            >
                              <div className="flex items-center justify-between text-xs gap-2">
                                <span className="font-bold text-white">{rev.author}</span>
                                <span className="text-[11px] text-white/40">
                                  {rev.date} · {rev.city}
                                </span>
                              </div>
                              <div className="flex items-center gap-0.5 text-amber-400">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3.5 h-3.5 ${
                                      i < rev.rating ? 'fill-current' : 'text-white/20'
                                    }`}
                                  />
                                ))}
                              </div>
                              <p className="text-xs text-white/80 leading-relaxed">
                                {rev.comment}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* 5-Star Written Review Form */}
                      <form
                        onSubmit={handleReviewSubmit}
                        className="bg-[#151821] border border-white/10 rounded-xl p-3.5 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#c9a86a]">
                            {isAr ? 'أضف تقييمك للقطعة:' : 'Rate & review this product:'}
                          </span>

                          {/* Interactive 5-Star Selector */}
                          <div className="flex items-center gap-2">
                            <div
                              className="flex items-center gap-1"
                              onMouseLeave={() => setHoverRating(null)}
                            >
                              {[1, 2, 3, 4, 5].map((s) => {
                                const filled = s <= activeRatingValue;
                                return (
                                  <button
                                    type="button"
                                    key={s}
                                    onMouseEnter={() => setHoverRating(s)}
                                    onClick={() => setRatingVal(s)}
                                    className="p-0.5 transition-transform hover:scale-110 focus:outline-none"
                                    aria-label={isAr ? `تقييم ${s} نجوم` : `Rate ${s} stars`}
                                  >
                                    <Star
                                      className={`w-5 h-5 transition-colors ${
                                        filled
                                          ? 'text-amber-400 fill-current'
                                          : 'text-white/25 hover:text-amber-300/70'
                                      }`}
                                    />
                                  </button>
                                );
                              })}
                            </div>
                            <span className="text-[11px] font-medium text-amber-300 min-w-[52px]">
                              {activeRatingLabel}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            required
                            value={authorName}
                            onChange={(e) => setAuthorName(e.target.value)}
                            placeholder={isAr ? 'الاسم الكريم *' : 'Your name *'}
                            className="bg-[#0e1016] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/35 focus:outline-none focus:border-[#c9a86a]"
                          />
                          <input
                            type="text"
                            value={authorCity}
                            onChange={(e) => setAuthorCity(e.target.value)}
                            placeholder={isAr ? 'المدينة (مثلاً: الرياض)' : 'City (e.g. Riyadh)'}
                            className="bg-[#0e1016] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/35 focus:outline-none focus:border-[#c9a86a]"
                          />
                        </div>

                        <textarea
                          required
                          rows={2}
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          placeholder={
                            isAr
                              ? 'اكتب تقييمك في جودة الخامة وتوزيع الإضاءة...'
                              : 'Write your review on craftsmanship and illumination...'
                          }
                          className="w-full bg-[#0e1016] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/35 focus:outline-none focus:border-[#c9a86a] resize-none"
                        />

                        <div className="flex items-center justify-between gap-3">
                          {reviewSubmitted ? (
                            <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                              <Check className="w-3.5 h-3.5" />
                              <span>
                                {isAr
                                  ? 'شكراً لك! تم نشر تقييمك بنجاح.'
                                  : 'Thank you! Your review has been posted.'}
                              </span>
                            </p>
                          ) : (
                            <span className="text-[11px] text-white/40">
                              {isAr
                                ? 'يظهر تقييمك مباشرة ضمن آراء العملاء'
                                : 'Your review appears immediately'}
                            </span>
                          )}

                          <button
                            type="submit"
                            className="px-4 py-1.5 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-lg transition-colors shrink-0"
                          >
                            {isAr ? 'نشر التقييم' : 'Submit Review'}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions: Quantity Stepper, Add to Cart, WhatsApp Order */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-4">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-white/20 rounded-lg bg-[#181b24] p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 active:scale-95"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center font-mono font-bold text-sm text-white tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 rounded flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 active:scale-95"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Favorite toggle */}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    className={`p-3 rounded-lg border transition-colors ${
                      isWishlisted
                        ? 'border-rose-500 bg-rose-500/10 text-rose-400'
                        : 'border-white/15 bg-white/5 text-white/70 hover:text-white'
                    }`}
                    aria-label="Toggle wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>

                  {/* Primary Add to Cart Button */}
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 min-h-[46px] bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-[#0d0f14] font-bold text-sm rounded-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#c9a86a]/20"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      {isAr
                        ? `إضافة للسلة (${Number((activePrice * quantity).toFixed(2))} ر.س)`
                        : `Add to Cart (${Number((activePrice * quantity).toFixed(2))} SAR)`}
                    </span>
                  </button>
                </div>

                {/* Direct WhatsApp Ordering */}
                <a
                  href={`https://wa.me/${cfg.whatsappRaw}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-[#25d366]/15 hover:bg-[#25d366]/25 border border-[#25d366]/30 text-[#25d366] text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {isAr
                      ? `طلب واستشارة فورية عبر واتساب (${cfg.whatsappDisplay})`
                      : `Direct WhatsApp (${cfg.whatsappDisplay})`}
                  </span>
                </a>

                {/* Added to cart toast feedback */}
                {addedToast && (
                  <div className="p-2.5 rounded-lg bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-center gap-2 animate-in fade-in">
                    <Check className="w-4 h-4" />
                    <span>
                      {isAr
                        ? 'تمت إضافة المنتج إلى سلة التسوق بنجاح!'
                        : 'Product added to your cart!'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Related Products Footer Row */}
          {relatedProducts.length > 0 && (
            <div className="bg-[#0e1017] p-6 border-t border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#c9a86a] mb-4 text-start">
                {isAr
                  ? 'قطع مكملة تناسب نفس التصميم والمساحة'
                  : 'Complementary Pieces'}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {relatedProducts.slice(0, 4).map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectRelated(rel)}
                    className="bg-[#14161c] border border-white/5 rounded-lg p-2.5 hover:border-[#c9a86a]/30 cursor-pointer transition-all flex flex-col gap-2 group"
                  >
                    <div className="aspect-square rounded overflow-hidden bg-[#0a0b0e]">
                      <img
                        src={rel.img}
                        alt={isAr ? rel.name : rel.nameEn || rel.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div>
                      <h5 className="text-xs font-semibold text-white group-hover:text-[#c9a86a] line-clamp-1">
                        {isAr ? rel.name : rel.nameEn}
                      </h5>
                      <span className="text-xs font-mono font-bold text-[#c9a86a] tabular-nums">
                        {rel.packOptions && rel.packOptions.length > 0 ? rel.packOptions[0].price : rel.price} {isAr ? 'ر.س' : 'SAR'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Fullscreen Gallery Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-150"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 end-4 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label={isAr ? 'إغلاق التكبير' : 'Close zoom'}
          >
            <X className="w-5 h-5" />
          </button>

          {galleryImages.length > 1 && (
            <div className="absolute top-5 start-5 px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-mono tabular-nums">
              {activeImgIndex + 1} / {galleryImages.length}
            </div>
          )}

          <div
            className="relative max-w-4xl w-full max-h-[80vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImg}
              alt={isAr ? product.name : product.nameEn || product.name}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl border border-white/10"
            />

            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImg}
                  className="absolute start-2 sm:-start-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#c9a86a] text-white hover:text-black border border-white/20 flex items-center justify-center transition-all"
                  aria-label={isAr ? 'الصورة السابقة' : 'Previous image'}
                >
                  {isAr ? (
                    <ChevronRight className="w-5 h-5" />
                  ) : (
                    <ChevronLeft className="w-5 h-5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNextImg}
                  className="absolute end-2 sm:-end-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#c9a86a] text-white hover:text-black border border-white/20 flex items-center justify-center transition-all"
                  aria-label={isAr ? 'الصورة التالية' : 'Next image'}
                >
                  {isAr ? (
                    <ChevronLeft className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </button>
              </>
            )}
          </div>

          {galleryImages.length > 1 && (
            <div
              className="mt-4 flex items-center gap-2 overflow-x-auto max-w-2xl px-2 py-1"
              onClick={(e) => e.stopPropagation()}
            >
              {galleryImages.map((imgSrc, i) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setActiveImgIndex(i)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                    i === activeImgIndex
                      ? 'border-[#c9a86a] scale-105 opacity-100'
                      : 'border-white/15 opacity-55 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};
