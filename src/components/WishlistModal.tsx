import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onAddAllToCart: () => void;
  lang: 'ar' | 'en';
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  onAddAllToCart,
  lang,
}) => {
  if (!isOpen) return null;

  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-[#12151c] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-start text-white my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#14161c]">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-500 fill-current" />
            <h3 className="text-lg font-bold font-serif text-white">
              {isAr ? 'قائمة المفضلة والمحفوظات' : 'Saved Wishlist'}
            </h3>
            <span className="text-xs font-mono font-bold bg-white/10 text-[#e9d5ab] px-2 py-0.5 rounded-full tabular-nums">
              {wishlist.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
          {wishlist.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/5 text-white/40 mx-auto flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-white">
                {isAr ? 'لم تقم بحفظ أي منتجات في المفضلة بعد' : 'Your wishlist is empty'}
              </h4>
              <p className="text-xs text-white/50 max-w-xs mx-auto">
                {isAr
                  ? 'انقر على رمز القلب في أي منتج لحفظه والرجوع إليه لاحقاً.'
                  : 'Click the heart icon on any product to save it for later inspection.'}
              </p>
            </div>
          ) : (
            wishlist.map((product) => (
              <div
                key={product.id}
                className="bg-[#181b24] border border-white/5 rounded-xl p-3.5 flex items-center justify-between gap-4"
              >
                <div className="w-16 h-16 rounded-lg bg-[#0a0b0e] overflow-hidden shrink-0 border border-white/10">
                  <img
                    src={product.img}
                    alt={isAr ? product.name : product.nameEn || product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h5 className="text-xs font-bold text-white truncate">
                    {isAr ? product.name : product.nameEn}
                  </h5>
                  <span className="text-[10px] text-white/40 block">
                    {product.code} · {product.material}
                  </span>
                  <div className="text-xs font-mono font-bold text-[#c9a86a] mt-1 tabular-nums">
                    {product.price} {isAr ? 'ر.س' : 'SAR'}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      onAddToCart(product);
                      onRemoveFromWishlist(product.id);
                    }}
                    className="px-3 py-1.5 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{isAr ? 'نقل للسلة' : 'Move to Cart'}</span>
                  </button>

                  <button
                    onClick={() => onRemoveFromWishlist(product.id)}
                    className="p-1.5 text-white/40 hover:text-rose-400 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {wishlist.length > 0 && (
          <div className="p-4 border-t border-white/10 bg-[#0e1017] flex items-center justify-between gap-3">
            <span className="text-xs text-white/50">
              {wishlist.length} {isAr ? 'منتجات محفوظة' : 'saved pieces'}
            </span>

            <button
              onClick={() => {
                onAddAllToCart();
                onClose();
              }}
              className="px-5 py-2.5 bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-[#0d0f14] font-bold text-xs rounded-lg hover:brightness-110 transition-all flex items-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isAr ? 'إضافة كل المحفوظات للسلة' : 'Add All to Cart'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
