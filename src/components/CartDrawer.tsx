import React from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Truck, 
  MessageCircle, 
  ArrowLeft, 
  ArrowRight
} from 'lucide-react';
import { CartItem, StoreSettings } from '../types';
import { STORE_CONFIG } from '../data/config';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number, packQty?: number) => void;
  onRemoveItem: (productId: string, packQty?: number) => void;
  onClearCart: () => void;
  onOpenCheckout: () => void;
  lang: 'ar' | 'en';
  settings?: StoreSettings;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart: _onClearCart,
  onOpenCheckout,
  lang,
  settings,
}) => {
  if (!isOpen) return null;

  const isAr = lang === 'ar';
  const cfg = settings || STORE_CONFIG;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  // Calculations
  const getItemUnitPrice = (item: CartItem) =>
    item.selectedPack ? item.selectedPack.price : item.product.price;

  const subtotal = Number(
    items.reduce((sum, item) => sum + getItemUnitPrice(item) * item.quantity, 0).toFixed(2)
  );
  const freeShippingThreshold = cfg.freeShippingThreshold;
  const shipping =
    items.length === 0 || freeShippingThreshold === 0 || subtotal >= freeShippingThreshold
      ? 0
      : cfg.shippingFee;
  const grandTotal = Number(Math.max(0, subtotal + shipping).toFixed(2));
  const vatAmount = Number(((grandTotal * 15) / 115).toFixed(2)); // 15% inclusive VAT

  const progressPercent =
    freeShippingThreshold <= 0
      ? 100
      : Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const remainingForFreeShipping = Math.max(0, Number((freeShippingThreshold - subtotal).toFixed(2)));

  // WhatsApp cart message
  const whatsappCartMessage = encodeURIComponent(
    isAr
      ? `السلام عليكم، أود تأكيد طلبي من متجر ${cfg.nameAr}:\n\n` +
        items
          .map((i, idx) => {
            const unitPrice = getItemUnitPrice(i);
            const packNote = i.selectedPack ? ` [${i.selectedPack.labelAr}]` : '';
            return `${idx + 1}. ${i.product.name}${packNote} (${i.product.code}) × ${i.quantity} = ${Number((unitPrice * i.quantity).toFixed(2))} ر.س`;
          })
          .join('\n') +
        `\n\n• المجموع الفرعي: ${subtotal} ر.س` +
        `\n• الشحن: ${shipping === 0 ? 'مجاني' : `${shipping} ر.س`}` +
        `\n• الإجمالي النهائي: ${grandTotal} ر.س\n\nيرجى تزويدي بالخطوات وتأكيد العنوان.`
      : `Hello, I would like to place an order from ${cfg.nameEn}:\n\n` +
        items
          .map((i, idx) => {
            const unitPrice = getItemUnitPrice(i);
            const packNote = i.selectedPack ? ` [${i.selectedPack.labelEn}]` : '';
            return `${idx + 1}. ${i.product.nameEn || i.product.name}${packNote} × ${i.quantity} = ${Number((unitPrice * i.quantity).toFixed(2))} SAR`;
          })
          .join('\n') +
        `\n\n• Subtotal: ${subtotal} SAR` +
        `\n• Shipping: ${shipping === 0 ? 'Free' : `${shipping} SAR`}` +
        `\n• Total: ${grandTotal} SAR`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 end-0 max-w-full flex pl-10">
        <div 
          className="w-screen max-w-md bg-[#12151c] border-s border-white/10 shadow-2xl flex flex-col justify-between text-start text-white"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#c9a86a]" />
              <h2 className="text-lg font-bold font-serif text-white">
                {isAr ? 'سلة التسوق' : 'Shopping Cart'}
              </h2>
              <span className="text-xs font-mono font-bold bg-[#c9a86a] text-black px-2 py-0.5 rounded-full tabular-nums">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-[#181b24] px-5 py-3 border-b border-white/5 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-white/80">
                <Truck className="w-3.5 h-3.5 text-[#c9a86a]" />
                {remainingForFreeShipping === 0 ? (
                  <span className="text-[#c9a86a] font-bold">
                    {isAr ? cfg.freeShippingUnlockedAr : 'You unlocked Free Shipping across KSA! 🎉'}
                  </span>
                ) : (
                  <span>
                    {isAr ? (
                      <>أضف بـ <b className="text-[#c9a86a] font-mono">{remainingForFreeShipping} ر.س</b> إضافية لشحن مجاني</>
                    ) : (
                      <>Add <b className="text-[#c9a86a] font-mono">{remainingForFreeShipping} SAR</b> more for free shipping</>
                    )}
                  </span>
                )}
              </div>
              <span className="font-mono text-[10px] text-white/50">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#c9a86a] to-[#e9d5ab] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Itemized List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-14 h-14 rounded-full bg-white/5 text-white/40 mx-auto flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-white">
                  {isAr ? 'سلة التسوق فارغة حالياً' : 'Your cart is currently empty'}
                </h3>
                <p className="text-xs text-white/60 max-w-xs mx-auto">
                  {isAr
                    ? 'اختر قطع الإنارة المفضلة لمنزلك وأضفها للسلة لاستكمال الشراء.'
                    : 'Explore our curated luminaires and add your favorite pieces to the cart.'}
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#c9a86a] text-black text-xs font-bold rounded-lg hover:brightness-110 transition-all inline-flex items-center gap-2"
                >
                  <span>{isAr ? 'تصفح المتجر الآن' : 'Browse Products'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              items.map((item) => {
                const packQty = item.selectedPack?.qty;
                const unitPrice = getItemUnitPrice(item);
                const rowKey = `${item.product.id}__${packQty ?? 'unit'}`;
                return (
                <div
                  key={rowKey}
                  className="bg-[#181b24] border border-white/5 rounded-xl p-3.5 flex gap-3.5 items-center justify-between"
                >
                  {/* Thumbnail */}
                  <div className="w-16 h-16 rounded-lg bg-[#0a0b0e] overflow-hidden shrink-0 border border-white/10">
                    <img
                      src={item.product.img}
                      alt={isAr ? item.product.name : item.product.nameEn || item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 text-start">
                    <h4 className="text-xs font-bold text-white truncate">
                      {isAr ? item.product.name : item.product.nameEn}
                    </h4>
                    <span className="text-[10px] text-white/40 block">
                      {item.product.code} · {item.product.watt}
                    </span>
                    {item.selectedPack && (
                      <span className="inline-block text-[10px] font-bold text-[#e9d5ab] bg-[#c9a86a]/15 border border-[#c9a86a]/30 px-1.5 py-0.5 rounded mt-1">
                        {isAr ? item.selectedPack.labelAr : item.selectedPack.labelEn}
                      </span>
                    )}
                    <div className="text-xs font-mono font-bold text-[#c9a86a] mt-1 tabular-nums">
                      {unitPrice} {isAr ? 'ر.س' : 'SAR'}
                    </div>
                  </div>

                  {/* Quantity Stepper & Delete */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="flex items-center border border-white/10 rounded-lg bg-[#12151c] p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1, packQty)}
                        className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center font-mono text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1, packQty)}
                        className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id, packQty)}
                      className="text-white/40 hover:text-rose-400 p-1 text-[11px] flex items-center gap-1 transition-colors"
                      title={isAr ? 'حذف من السلة' : 'Remove item'}
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{isAr ? 'حذف' : 'Remove'}</span>
                    </button>
                  </div>
                </div>
                );
              })
            )}
          </div>

          {/* Footer Controls & Summary (Only if items exist) */}
          {items.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-[#0e1017] space-y-4">
              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-white/70">
                <div className="flex justify-between">
                  <span>{isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                  <span className="font-mono text-white tabular-nums">{subtotal} {isAr ? 'ر.س' : 'SAR'}</span>
                </div>

                <div className="flex justify-between">
                  <span>{isAr ? 'الشحن والتوصيل:' : 'Shipping:'}</span>
                  <span className="font-mono text-white tabular-nums">
                    {shipping === 0 ? (
                      <span className="text-[#c9a86a] font-bold">{isAr ? 'مجاني' : 'Free'}</span>
                    ) : (
                      `${shipping} ${isAr ? 'ر.س' : 'SAR'}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-[11px] text-white/40">
                  <span>{isAr ? 'ضريبة القيمة المضافة 15% (مشمولة):' : 'VAT 15% (included):'}</span>
                  <span className="font-mono tabular-nums">{vatAmount} {isAr ? 'ر.س' : 'SAR'}</span>
                </div>

                <div className="flex justify-between items-baseline pt-2 border-t border-white/10 text-base font-bold text-white">
                  <span>{isAr ? 'الإجمالي النهائي:' : 'Total Amount:'}</span>
                  <span className="font-mono text-xl text-[#c9a86a] tabular-nums">
                    {grandTotal} {isAr ? 'ر.س' : 'SAR'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenCheckout();
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-[#0d0f14] font-bold text-sm rounded-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#c9a86a]/20"
                >
                  <span>{isAr ? 'متابعة لإتمام الطلب' : 'Proceed to Checkout'}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${cfg.whatsappRaw}?text=${whatsappCartMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-[#25d366]/15 hover:bg-[#25d366]/25 border border-[#25d366]/30 text-[#25d366] text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isAr ? `إرسال السلة عبر واتساب (${cfg.whatsappDisplay})` : `Checkout via WhatsApp (${cfg.whatsappDisplay})`}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
