import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  Star, 
  Share2, 
  PhoneCall, 
  Check, 
  Plus, 
  Minus,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { Product, Review } from '../types';
import { STORE_CONFIG } from '../data/config';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
  relatedProducts: Product[];
  onSelectRelated: (product: Product) => void;
  lang: 'ar' | 'en';
}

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
}) => {
  if (!product) return null;

  const isAr = lang === 'ar';
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');
  const [addedToast, setAddedToast] = useState(false);
  const [activeImg, setActiveImg] = useState<string>(product.img);

  useEffect(() => {
    setActiveImg(product.img);
  }, [product.id, product.img]);

  // Review form states
  const [authorName, setAuthorName] = useState('');
  const [authorCity, setAuthorCity] = useState('');
  const [ratingVal, setRatingVal] = useState(5);
  const [commentText, setCommentText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const discount = product.old - product.price;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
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
    setCommentText('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const whatsappMessage = encodeURIComponent(
    isAr
      ? `السلام عليكم، أود الاستفسار والطلب لمنتج:\n• ${product.name} (${product.code})\n• السعر: ${product.price} ر.س\n• الكمية المطلوبة: ${quantity}`
      : `Hello, I would like to order:\n• ${product.nameEn || product.name} (${product.code})\n• Price: ${product.price} SAR\n• Quantity: ${quantity}`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200">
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
              <div className="relative aspect-square rounded-xl overflow-hidden bg-[#14161c] border border-white/10">
                <img
                  src={activeImg || product.img}
                  alt={isAr ? product.name : product.nameEn || product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-3 start-3 bg-[#c9a86a] text-black text-xs font-bold px-2.5 py-1 rounded shadow">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Gallery Thumbnails if multiple images exist */}
              {product.images && product.images.length > 1 && (
                <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                  {product.images.map((imgSrc, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImg(imgSrc)}
                      className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                        activeImg === imgSrc
                          ? 'border-[#c9a86a] scale-105 shadow-md shadow-[#c9a86a]/20'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={imgSrc} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Guarantees bar */}
            <div className="mt-6 pt-4 border-t border-white/10 space-y-2.5 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#c9a86a] shrink-0" />
                <span>{isAr ? 'ضمان سنتين من الوكيل المعتمد' : '2-Year authorized dealer warranty'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#c9a86a] shrink-0" />
                <span>{isAr ? 'شحن سريع ومجاني للطلبات فوق 499 ر.س' : 'Free shipping on orders > 499 SAR'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#c9a86a] shrink-0" />
                <span>{isAr ? 'كريستال ومعدن نقي مقاوم للصدأ' : 'Pure crystal & rustproof alloy'}</span>
              </div>
            </div>
          </div>

          {/* Contiguous Purchase Module Column (7 cols) */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Code kicker */}
              <div className="flex items-center justify-between text-xs text-white/50">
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

              {/* Price & Discount */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-3xl font-bold font-mono text-[#c9a86a] tabular-nums">
                  {product.price} {isAr ? 'ر.س' : 'SAR'}
                </span>
                {product.old > product.price && (
                  <>
                    <span className="text-sm font-mono text-white/40 line-through tabular-nums">
                      {product.old} {isAr ? 'ر.س' : 'SAR'}
                    </span>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {isAr ? `وفرت ${Number(discount.toFixed(2))} ر.س` : `Saved ${Number(discount.toFixed(2))} SAR`}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-white/70 leading-relaxed">
                {isAr ? product.desc : product.descEn}
              </p>

              {/* Stock status indicator */}
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>{isAr ? 'متوفر في المستودع وجاهز للشحن الفوري' : 'In stock and ready for immediate dispatch'}</span>
              </div>

              {/* Specs & Reviews Tabs */}
              <div className="pt-2">
                <div className="flex border-b border-white/10 gap-6 text-sm font-medium">
                  <button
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
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2.5 transition-colors border-b-2 -mb-px flex items-center gap-1.5 ${
                      activeTab === 'reviews'
                        ? 'border-[#c9a86a] text-[#c9a86a]'
                        : 'border-transparent text-white/60 hover:text-white'
                    }`}
                  >
                    <span>{isAr ? 'التقييمات والتجارب' : 'Customer Reviews'}</span>
                    <span className="text-xs bg-white/10 px-1.5 py-0.2 rounded font-mono">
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
                  <div className="pt-4 space-y-4 max-h-56 overflow-y-auto pe-2">
                    {productReviews.length === 0 ? (
                      <p className="text-xs text-white/50 italic py-2">
                        {isAr ? 'كن أول من يكتب تقييماً لهذه القطعة الراقية!' : 'Be the first to review this piece!'}
                      </p>
                    ) : (
                      productReviews.map((rev) => (
                        <div key={rev.id} className="bg-[#181b24] p-3 rounded-lg border border-white/5 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-white">{rev.author}</span>
                            <span className="text-white/40">{rev.date} · {rev.city}</span>
                          </div>
                          <div className="flex text-amber-400">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${i < rev.rating ? 'fill-current' : 'text-white/20'}`}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-white/75 leading-relaxed">{rev.comment}</p>
                        </div>
                      ))
                    )}

                    {/* Quick review form */}
                    <form onSubmit={handleReviewSubmit} className="pt-2 border-t border-white/10 space-y-2">
                      <span className="text-xs font-semibold text-[#c9a86a] block">
                        {isAr ? 'أضف تقييمك وتجربتك:' : 'Add your review:'}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          value={authorName}
                          onChange={(e) => setAuthorName(e.target.value)}
                          placeholder={isAr ? 'اسمك الكريم' : 'Your name'}
                          className="bg-[#12151c] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={authorCity}
                          onChange={(e) => setAuthorCity(e.target.value)}
                          placeholder={isAr ? 'المدينة (مثلاً: الرياض)' : 'City (e.g. Riyadh)'}
                          className="bg-[#12151c] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white"
                        />
                      </div>
                      <textarea
                        required
                        rows={2}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder={isAr ? 'اكتب رأيك في خامة المنتج وتوزيع الإضاءة...' : 'Your comments on the lighting quality and craftsmanship...'}
                        className="w-full bg-[#12151c] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white"
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-white/60">
                          <span>{isAr ? 'التقييم:' : 'Rating:'}</span>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <button
                              type="button"
                              key={s}
                              onClick={() => setRatingVal(s)}
                              className="text-amber-400 p-0.5"
                            >
                              <Star className={`w-3.5 h-3.5 ${s <= ratingVal ? 'fill-current' : 'text-white/20'}`} />
                            </button>
                          ))}
                        </div>
                        <button
                          type="submit"
                          className="px-3 py-1 bg-white/10 hover:bg-[#c9a86a] hover:text-black text-white text-xs font-bold rounded transition-colors"
                        >
                          {isAr ? 'إرسال التقييم' : 'Submit Review'}
                        </button>
                      </div>
                      {reviewSubmitted && (
                        <p className="text-[11px] text-emerald-400">{isAr ? 'شكراً لك! تم إضافة تقييمك بنجاح.' : 'Thank you! Review submitted.'}</p>
                      )}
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
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 active:scale-95"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Favorite toggle */}
                <button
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
                  onClick={handleAddToCart}
                  className="flex-1 min-h-[46px] bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-[#0d0f14] font-bold text-sm rounded-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#c9a86a]/20"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {isAr
                      ? `إضافة للسلة (${Number((product.price * quantity).toFixed(2))} ر.س)`
                      : `Add to Cart (${Number((product.price * quantity).toFixed(2))} SAR)`}
                  </span>
                </button>
              </div>

              {/* Direct WhatsApp Ordering */}
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappRaw}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-[#25d366]/15 hover:bg-[#25d366]/25 border border-[#25d366]/30 text-[#25d366] text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isAr ? `طلب واستشارة فورية عبر واتساب (${STORE_CONFIG.whatsappDisplay})` : `Direct WhatsApp (${STORE_CONFIG.whatsappDisplay})`}</span>
              </a>

              {/* Added to cart toast feedback */}
              {addedToast && (
                <div className="p-2.5 rounded-lg bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4" />
                  <span>{isAr ? 'تمت إضافة المنتج إلى سلة التسوق بنجاح!' : 'Product added to your cart!'}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products Footer Row */}
        {relatedProducts.length > 0 && (
          <div className="bg-[#0e1017] p-6 border-t border-white/10">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#c9a86a] mb-4 text-start">
              {isAr ? 'قطع مكملة تناسب نفس التصميم والمساحة' : 'Complementary Pieces'}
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
                      {rel.price} {isAr ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
