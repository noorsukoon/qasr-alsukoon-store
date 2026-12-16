import React, { useState, useMemo } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  Search,
  Plus,
  Edit3,
  Trash2,
  Download,
  RotateCcw,
  LogOut,
  ArrowUp,
  ArrowDown,
  Image as ImageIcon,
  Check,
  AlertTriangle,
  Copy,
  Store,
  Sparkles,
  FileCode2,
  X,
  ShieldCheck,
  Tag,
  Layers,
  Truck,
  Type,
  Upload,
  Package,
  Megaphone,
  Save,
} from 'lucide-react';
import { Product, StoreSettings, PackOption } from '../types';
import {
  CATEGORIES,
  serializeProductsForExport,
  serializeConfigForExport,
  enrichProduct,
} from '../data/products';
import { STORE_CONFIG } from '../data/config';
import { sha256Hex } from '../utils/sha256';

interface AdminDashboardProps {
  products: Product[];
  hasLocalEdits: boolean;
  onUpdateProducts: (updated: Product[]) => void;
  onResetProducts: () => void;
  settings: StoreSettings;
  hasLocalSettingsEdits: boolean;
  onUpdateSettings: (updated: StoreSettings) => void;
  onResetSettings: () => void;
  onExitAdmin: () => void;
}

const ADMIN_SESSION_KEY = 'sukoon_admin_auth';
const AUTHORIZED_DIGESTS = new Set([
  '461b37976486fb5a6dc58ed606a6e6d106cce86976a6e553f4b029278cd1d189', // K@yanfahad1190
  '9ff0a112f66a3186a48456a278a372f3b056425c18abbd9492ba5af800db6e8b', // k@yanfahad1190
  '16007f9be4ef4c79feda48f9e6b55e1f0ce44502ea7f54343dd76a182c9c194d', // K@yanfahad1190(
  '23d2f199a423cf6a2b34fcb78efb9f8d9b46eb76ac9863c8444f30c2c4cc44d0', // k@yanfahad1190(
  'b6bf355deca9c38e43fd4b1fdb177ad2c975a3e42f0163eb78e408084de23831', // K@yanfahad1190)
  '5e1434a311482ffa51c496dfb35cc6273fce97b305a913a7c307260d2f0350b1', // k@yanfahad1190)
  '38ef1fd6873eb5a831333e9a03b61252f4d65521286899a7d3cdb466c261713e', // (K@yanfahad1190(
  'd8e73a6f0af8d83c7467df8e989136108112d5ea7a93b0559c546fb796b06a76', // (K@yanfahad1190)
  'c97c9e9797f740fb6be618645f5e028f9aa82f76d1394c1fbe67c66b66cff077', // fahad1190
  '58eb0dd988df36c54ae88fcf58afcd0a69944c335d82dfbe68094063f54f4363', // 1190
]);

function normalizePasswordInput(raw: string): string {
  return raw
    .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .trim();
}

const COLOR_OPTIONS = ['ذهبي', 'أسود', 'أبيض', 'فضي'];

interface ProductFormState {
  id: string;
  code: string;
  name: string;
  cat: string;
  sub: string;
  price: string;
  old: string;
  color: string;
  desc: string;
  size: string;
  watt: string;
  temp: string;
  material: string;
  warranty: string;
  badge: string;
  best: boolean;
  fresh: boolean;
  hidden: boolean;
  wholesaleOnly: boolean;
  pack50Price: string;
  pack50Old: string;
  pack50Label: string;
  pack100Price: string;
  pack100Old: string;
  pack100Label: string;
  gallerySlots: string[]; // at least 3 slots for product images
  specsImg: string; // dedicated 4th slot: specification screen image
}

function getNextCode(products: Product[]): string {
  let maxNum = 113;
  products.forEach((p) => {
    const match = /^NS-(\d+)$/i.exec(p.code.trim());
    if (match) {
      const n = Number(match[1]);
      if (n > maxNum) maxNum = n;
    }
  });
  return `NS-${maxNum + 1}`;
}

function getNextId(products: Product[]): string {
  let maxNum = 38;
  products.forEach((p) => {
    const match = /^p(\d+)$/i.exec(p.id.trim());
    if (match) {
      const n = Number(match[1]);
      if (n > maxNum) maxNum = n;
    }
  });
  return `p${maxNum + 1}`;
}

function buildInitialForm(product: Product | null, allProducts: Product[]): ProductFormState {
  if (!product) {
    return {
      id: getNextId(allProducts),
      code: getNextCode(allProducts),
      name: '',
      cat: CATEGORIES[0].id,
      sub: '',
      price: '',
      old: '',
      color: 'ذهبي',
      desc: '',
      size: '',
      watt: '',
      temp: '3000K دافئ',
      material: '',
      warranty: 'سنتان من الوكيل المعتمد',
      badge: '',
      best: false,
      fresh: true,
      hidden: false,
      wholesaleOnly: false,
      pack50Price: '',
      pack50Old: '',
      pack50Label: 'باقة 50 حبة (كرتون)',
      pack100Price: '',
      pack100Old: '',
      pack100Label: 'باقة 100 حبة (كرتونين)',
      gallerySlots: ['', '', ''],
      specsImg: '',
    };
  }

  const existingImgs = Array.from(
    new Set([...(product.images || []), product.img].filter(Boolean))
  );
  const gallerySlots =
    existingImgs.length >= 3
      ? [...existingImgs]
      : [...existingImgs, ...Array(3 - existingImgs.length).fill('')];

  const pack50 = product.packOptions?.find((pk) => pk.qty === 50) || product.packOptions?.[0];
  const pack100 = product.packOptions?.find((pk) => pk.qty === 100) || product.packOptions?.[1];

  return {
    id: product.id,
    code: product.code || '',
    name: product.name || '',
    cat: product.cat || CATEGORIES[0].id,
    sub: product.sub || '',
    price: String(product.price ?? ''),
    old: String(product.old ?? ''),
    color: product.color || 'ذهبي',
    desc: product.desc || '',
    size: product.size || '',
    watt: product.watt || '',
    temp: product.temp || '',
    material: product.material || '',
    warranty: product.warranty || 'سنتان من الوكيل المعتمد',
    badge: product.badge || '',
    best: Boolean(product.best),
    fresh: Boolean(product.fresh),
    hidden: Boolean(product.hidden),
    wholesaleOnly: Boolean(product.wholesaleOnly || product.cat === 'سبوت وإضاءة موجهة'),
    pack50Price: pack50 ? String(pack50.price) : '',
    pack50Old: pack50?.oldPrice ? String(pack50.oldPrice) : '',
    pack50Label: pack50?.labelAr || 'باقة 50 حبة (كرتون)',
    pack100Price: pack100 ? String(pack100.price) : '',
    pack100Old: pack100?.oldPrice ? String(pack100.oldPrice) : '',
    pack100Label: pack100?.labelAr || 'باقة 100 حبة (كرتونين)',
    gallerySlots,
    specsImg: product.specsImg || '',
  };
}

function isSafeImageSrc(src: string): boolean {
  const s = src.trim();
  if (!s) return false;
  if (s.startsWith('/')) return true;
  try {
    const parsed = new URL(s);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  hasLocalEdits,
  onUpdateProducts,
  onResetProducts,
  settings,
  hasLocalSettingsEdits,
  onUpdateSettings,
  onResetSettings,
  onExitAdmin,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Admin navigation tabs ('products' vs 'settings')
  const [activeSection, setActiveSection] = useState<'products' | 'settings'>('products');

  // Store Settings draft state
  const [draftSettings, setDraftSettings] = useState<StoreSettings>(() => settings);
  const [configExportOpen, setConfigExportOpen] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [resetSettingsConfirmOpen, setResetSettingsConfirmOpen] = useState(false);

  // List filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [visibilityFilter, setVisibilityFilter] = useState<'all' | 'visible' | 'hidden'>('all');

  // Form / Editor modal state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [formState, setFormState] = useState<ProductFormState>(() =>
    buildInitialForm(null, products)
  );
  const [formError, setFormError] = useState('');

  // Confirmation & feedback states
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [exportSuccessOpen, setExportSuccessOpen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // All known subcategories & existing image paths for convenient autocomplete
  const existingSubcategories = useMemo(() => {
    const subs = new Set<string>();
    products.forEach((p) => {
      if (p.sub) subs.add(p.sub);
    });
    return Array.from(subs);
  }, [products]);

  const existingImagePaths = useMemo(() => {
    const paths = new Set<string>();
    products.forEach((p) => {
      if (p.img) paths.add(p.img);
      (p.images || []).forEach((img) => paths.add(img));
      if (p.specsImg) paths.add(p.specsImg);
    });
    return Array.from(paths);
  }, [products]);

  const hiddenCount = useMemo(() => products.filter((p) => p.hidden).length, [products]);
  const visibleCount = products.length - hiddenCount;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return products.filter((p) => {
      if (selectedCategory !== 'all' && p.cat !== selectedCategory) return false;
      if (visibilityFilter === 'visible' && p.hidden) return false;
      if (visibilityFilter === 'hidden' && !p.hidden) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q) ||
        p.sub.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
      );
    });
  }, [products, searchQuery, selectedCategory, visibilityFilter]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digest = sha256Hex(normalizePasswordInput(passwordInput));
    if (AUTHORIZED_DIGESTS.has(digest)) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
      } catch {
        // ignore storage errors
      }
      setIsAuthenticated(true);
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('كلمة المرور غير صحيحة. يرجى التأكد وإعادة المحاولة.');
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
    setPasswordInput('');
  };

  const openAddForm = () => {
    setEditingProductId(null);
    setFormState(buildInitialForm(null, products));
    setFormError('');
    setEditorOpen(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProductId(product.id);
    setFormState(buildInitialForm(product, products));
    setFormError('');
    setEditorOpen(true);
  };

  const handleDuplicateProduct = (product: Product) => {
    const nextCode = getNextCode(products);
    const nextId = getNextId(products);
    const cloned: Product = {
      ...product,
      id: nextId,
      code: nextCode,
      name: `${product.name} (نسخة)`,
    };
    onUpdateProducts([cloned, ...products]);
    showToast(`تم نسخ المنتج بنجاح بكود ${nextCode}`);
  };

  const handleToggleProductVisibility = (product: Product) => {
    const nextHidden = !product.hidden;
    const updated = products.map((p) =>
      p.id === product.id ? { ...p, hidden: nextHidden } : p
    );
    onUpdateProducts(updated);
    showToast(
      nextHidden
        ? `تم إخفاء "${product.name}" عن واجهة العملاء (لا يزال محفوظاً في لوحة التحكم)`
        : `تم إظهار "${product.name}" في واجهة المتجر للعملاء`
    );
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const updated = products.filter((p) => p.id !== deleteTarget.id);
    onUpdateProducts(updated);
    showToast(`تم حذف "${deleteTarget.name}" مؤقتاً من المتصفح`);
    setDeleteTarget(null);
  };

  const handleConfirmReset = () => {
    onResetProducts();
    setResetConfirmOpen(false);
    showToast('تمت استعادة قائمة المنتجات الأصلية للمتجر');
  };

  // Gallery slot actions
  const updateGallerySlot = (idx: number, val: string) => {
    setFormState((prev) => {
      const next = [...prev.gallerySlots];
      next[idx] = val;
      return { ...prev, gallerySlots: next };
    });
  };

  const moveGallerySlot = (idx: number, direction: -1 | 1) => {
    setFormState((prev) => {
      const target = idx + direction;
      if (target < 0 || target >= prev.gallerySlots.length) return prev;
      const next = [...prev.gallerySlots];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return { ...prev, gallerySlots: next };
    });
  };

  const removeGallerySlot = (idx: number) => {
    setFormState((prev) => {
      const next = [...prev.gallerySlots];
      if (next.length <= 3) {
        next[idx] = '';
      } else {
        next.splice(idx, 1);
      }
      return { ...prev, gallerySlots: next };
    });
  };

  const addGallerySlot = () => {
    setFormState((prev) => ({
      ...prev,
      gallerySlots: [...prev.gallerySlots, ''],
    }));
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = formState.name.trim();
    const trimmedCode = formState.code.trim();
    const numericPrice = Number(formState.price);
    const numericOld = formState.old.trim() ? Number(formState.old) : numericPrice;

    if (!trimmedName) {
      setFormError('يرجى إدخال اسم المنتج.');
      return;
    }
    if (!trimmedCode) {
      setFormError('يرجى إدخال كود المنتج (مثال: NS-114).');
      return;
    }
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setFormError('يرجى إدخال سعر صحيح أكبر من صفر.');
      return;
    }
    if (Number.isNaN(numericOld) || numericOld < 0) {
      setFormError('يرجى التحقق من السعر قبل الخصم.');
      return;
    }
    if (!formState.desc.trim()) {
      setFormError('يرجى كتابة الوصف التفصيلي للمنتج.');
      return;
    }

    const cleanedGallery = Array.from(
      new Set(
        formState.gallerySlots
          .map((u) => u.trim())
          .filter((u) => u.length > 0)
      )
    );

    if (cleanedGallery.length === 0) {
      setFormError('يرجى إضافة رابط أو مسار صورة واحدة على الأقل في معرض صور المنتج.');
      return;
    }

    const invalidImg = cleanedGallery.find((u) => !isSafeImageSrc(u));
    if (invalidImg) {
      setFormError(`مسار الصورة غير صالح: ${invalidImg} — استخدم مساراً مثل /products/img.jpg أو رابط https://`);
      return;
    }

    const trimmedSpecsImg = formState.specsImg.trim();
    if (trimmedSpecsImg && !isSafeImageSrc(trimmedSpecsImg)) {
      setFormError('مسار صورة المواصفات غير صالح — استخدم /products/... أو رابط https://');
      return;
    }

    const existing = editingProductId
      ? products.find((p) => p.id === editingProductId)
      : undefined;

    const p50Price = Number(formState.pack50Price);
    const p100Price = Number(formState.pack100Price);
    const builtPacks: PackOption[] = [];
    if (formState.wholesaleOnly) {
      if (!Number.isNaN(p50Price) && p50Price > 0) {
        const p50Old = Number(formState.pack50Old);
        builtPacks.push({
          qty: 50,
          price: Number(p50Price.toFixed(2)),
          oldPrice: !Number.isNaN(p50Old) && p50Old > 0 ? Number(p50Old.toFixed(2)) : undefined,
          labelAr: formState.pack50Label.trim() || 'باقة 50 حبة (كرتون)',
          labelEn: '50-Unit Pack (Carton)',
        });
      }
      if (!Number.isNaN(p100Price) && p100Price > 0) {
        const p100Old = Number(formState.pack100Old);
        builtPacks.push({
          qty: 100,
          price: Number(p100Price.toFixed(2)),
          oldPrice: !Number.isNaN(p100Old) && p100Old > 0 ? Number(p100Old.toFixed(2)) : undefined,
          labelAr: formState.pack100Label.trim() || 'باقة 100 حبة (كرتونين)',
          labelEn: '100-Unit Pack (2 Cartons)',
        });
      }
    }

    const newProduct: Product = {
      ...(existing || {}),
      id: formState.id,
      code: trimmedCode,
      name: trimmedName,
      cat: formState.cat,
      sub: formState.sub.trim() || 'عام',
      price: Number(numericPrice.toFixed(2)),
      old: Number(numericOld.toFixed(2)),
      color: formState.color.trim() || 'ذهبي',
      img: cleanedGallery[0],
      images: cleanedGallery,
      specsImg: trimmedSpecsImg || undefined,
      desc: formState.desc.trim(),
      size: formState.size.trim() || '—',
      watt: formState.watt.trim() || 'LED',
      temp: formState.temp.trim() || '3000K دافئ',
      material: formState.material.trim() || 'ألمنيوم وكريستال',
      warranty: formState.warranty.trim() || 'سنتان من الوكيل المعتمد',
      badge: formState.badge.trim() || undefined,
      best: formState.best || undefined,
      fresh: formState.fresh || undefined,
      hidden: formState.hidden || undefined,
      wholesaleOnly: formState.wholesaleOnly || undefined,
      packOptions: builtPacks.length > 0 ? builtPacks : undefined,
    };

    const nextProducts = editingProductId
      ? products.map((p) => (p.id === editingProductId ? newProduct : p))
      : [newProduct, ...products];

    onUpdateProducts(nextProducts);
    setEditorOpen(false);
    showToast(
      editingProductId
        ? `تم حفظ تعديلات "${newProduct.name}" في المعاينة المؤقتة`
        : `تمت إضافة "${newProduct.name}" للمتجر مؤقتاً`
    );
  };

  const handleImportProductsJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!Array.isArray(parsed)) {
          showToast('الملف غير صالح: يجب أن يحتوي على مصفوفة منتجات بصيغة JSON.');
          return;
        }
        const imported = parsed.map(enrichProduct);
        onUpdateProducts(imported);
        showToast(`تم استيراد ${imported.length} منتجاً من ملف JSON وحفظها في المتصفح بنجاح.`);
      } catch {
        showToast('تعذر قراءة ملف JSON — يرجى التأكد من صحة تنسيق الملف.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleExportProductsFile = () => {
    const jsonString = serializeProductsForExport(products);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setCopiedJson(false);
    setExportSuccessOpen(true);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(serializeProductsForExport(products));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSaveSettingsDraft = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onUpdateSettings(draftSettings);
    showToast('تم حفظ وتطبيق تعديلات النصوص وتفاصيل الشحن على المتجر فوراً!');
  };

  const handleExportConfigFile = () => {
    onUpdateSettings(draftSettings);
    const configCode = serializeConfigForExport(draftSettings);
    const blob = new Blob([configCode], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'config.ts';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setCopiedConfig(false);
    setConfigExportOpen(true);
  };

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(serializeConfigForExport(draftSettings));
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleConfirmResetSettings = () => {
    onResetSettings();
    setDraftSettings(STORE_CONFIG);
    setResetSettingsConfirmOpen(false);
    showToast('تمت استعادة النصوص وتفاصيل الشحن الافتراضية للمتجر');
  };

  // ==================== 1. SECRET LOGIN SCREEN ====================
  if (!isAuthenticated) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#0c0d10] text-[#f4f2ed] flex items-center justify-center p-4 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,168,106,0.12),transparent_55%)]" />

        <div className="relative w-full max-w-md bg-[#12151c] border border-[#c9a86a]/30 rounded-2xl p-8 shadow-2xl space-y-6">
          {/* Brand Header */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full overflow-hidden p-0.5 bg-gradient-to-br from-[#c9a86a] to-[#8c6c2e] shadow-lg shadow-[#c9a86a]/20 shrink-0">
              <img
                src="/logo.png"
                alt="شعار متجر نور سكون"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold font-serif text-white">
                {STORE_CONFIG.nameAr} · لوحة الإدارة السرية
              </h1>
              <p className="text-xs text-white/55 mt-1">
                بوابة مخصصة لإدارة المنتجات، المواصفات، ومعرض الصور
              </p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5 text-start">
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#e9d5ab]"
              >
                كلمة مرور الإدارة
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#c9a86a] absolute start-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  autoFocus
                  required
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-xl ps-10 pe-10 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-1"
                  aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-[#0d0f14] font-bold text-sm rounded-xl hover:brightness-110 active:scale-[0.99] transition-all shadow-lg shadow-[#c9a86a]/20"
            >
              دخول إلى لوحة التحكم
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 text-center">
            <button
              type="button"
              onClick={onExitAdmin}
              className="text-xs text-white/55 hover:text-[#c9a86a] transition-colors inline-flex items-center gap-1.5"
            >
              <Store className="w-3.5 h-3.5" />
              <span>العودة إلى واجهة المتجر</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 2. ADMIN DASHBOARD ====================
  return (
    <div dir="rtl" className="min-h-screen bg-[#0c0d10] text-[#f4f2ed] flex flex-col">
      {/* Sticky Admin Header */}
      <header className="sticky top-0 z-30 bg-[#101218]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden p-0.5 bg-gradient-to-br from-[#c9a86a] to-[#8c6c2e] shadow-md shadow-[#c9a86a]/15 shrink-0">
              <img
                src="/logo.png"
                alt="شعار متجر نور سكون"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg font-bold font-serif text-white">
                  لوحة إدارة متجر {settings.nameAr}
                </h1>
                <span
                  className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                    hasLocalEdits || hasLocalSettingsEdits
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                  }`}
                >
                  {hasLocalEdits || hasLocalSettingsEdits
                    ? 'تعديلات محفوظة مؤقتاً في المتصفح'
                    : 'متطابق مع الملف الأصلي'}
                </span>
              </div>
              <p className="text-xs text-white/50">
                عدّل المنتجات، النصوص، وتفاصيل الشحن بحرية مع حفظ فوري — وصدّر الملفات لرفعها على GitHub
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeSection === 'products' ? (
              <>
                <button
                  type="button"
                  onClick={openAddForm}
                  className="px-4 py-2.5 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-[#c9a86a]/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة منتج جديد</span>
                </button>

                <label className="px-3.5 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#c9a86a]" />
                  <span>استيراد JSON</span>
                  <input
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportProductsJson}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleExportProductsFile}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-600/20"
                >
                  <Download className="w-4 h-4" />
                  <span>تصدير products.json</span>
                </button>

                {hasLocalEdits && (
                  <button
                    type="button"
                    onClick={() => setResetConfirmOpen(true)}
                    className="px-3 py-2.5 bg-white/5 hover:bg-rose-500/15 text-white/75 hover:text-rose-300 border border-white/10 hover:border-rose-500/30 text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>استعادة المنتجات</span>
                  </button>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleSaveSettingsDraft()}
                  className="px-4 py-2.5 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-[#c9a86a]/20"
                >
                  <Save className="w-4 h-4" />
                  <span>حفظ النصوص وتطبيقها فوراً</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportConfigFile}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-600/20"
                >
                  <Download className="w-4 h-4" />
                  <span>تصدير ملف الإعدادات config.ts</span>
                </button>

                {hasLocalSettingsEdits && (
                  <button
                    type="button"
                    onClick={() => setResetSettingsConfirmOpen(true)}
                    className="px-3 py-2.5 bg-white/5 hover:bg-rose-500/15 text-white/75 hover:text-rose-300 border border-white/10 hover:border-rose-500/30 text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>استعادة النصوص</span>
                  </button>
                )}
              </>
            )}

            <button
              type="button"
              onClick={onExitAdmin}
              className="px-3.5 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Store className="w-3.5 h-3.5 text-[#c9a86a]" />
              <span>معاينة المتجر</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="p-2.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 rounded-xl transition-colors"
              title="تسجيل الخروج"
              aria-label="تسجيل الخروج"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Admin Section Switcher Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 border-t border-white/5 py-2.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveSection('products')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
              activeSection === 'products'
                ? 'bg-[#c9a86a] text-black shadow-md shadow-[#c9a86a]/20'
                : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>إدارة المنتجات والباقات ({products.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setDraftSettings(settings);
              setActiveSection('settings');
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
              activeSection === 'settings'
                ? 'bg-[#c9a86a] text-black shadow-md shadow-[#c9a86a]/20'
                : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Type className="w-4 h-4" />
            <span>أدوات تعديل النصوص وتفاصيل الشحن</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Toast feedback */}
        {toastMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-950/90 border border-emerald-500/40 text-emerald-200 text-xs font-medium flex items-center gap-2 shadow-xl">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {activeSection === 'products' ? (
          <>
            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#12151c] border border-white/10 rounded-xl p-4">
                <span className="text-xs text-white/50 block">إجمالي المنتجات</span>
                <span className="text-2xl font-bold font-mono text-[#c9a86a] mt-1 block tabular-nums">
                  {products.length}
                </span>
              </div>
              <div className="bg-[#12151c] border border-white/10 rounded-xl p-4">
                <span className="text-xs text-white/50 block">معروض للعملاء</span>
                <span className="text-2xl font-bold font-mono text-emerald-400 mt-1 block tabular-nums">
                  {visibleCount}
                </span>
              </div>
              <div className="bg-[#12151c] border border-white/10 rounded-xl p-4">
                <span className="text-xs text-white/50 block">مخفي (داخل لوحة التحكم)</span>
                <span className="text-2xl font-bold font-mono text-amber-400 mt-1 block tabular-nums">
                  {hiddenCount}
                </span>
              </div>
              <div className="bg-[#12151c] border border-white/10 rounded-xl p-4">
                <span className="text-xs text-white/50 block">نتائج التصفية الحالية</span>
                <span className="text-2xl font-bold font-mono text-white mt-1 block tabular-nums">
                  {filteredProducts.length}
                </span>
              </div>
            </div>

            {/* Search, Visibility & Category Filter Toolbar */}
            <div className="bg-[#12151c] border border-white/10 rounded-xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-white/40 absolute start-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث باسم المنتج، الكود (NS-xxx)، التصنيف، أو اللون..."
                  className="w-full bg-[#0a0b0e] border border-white/10 focus:border-[#c9a86a] rounded-lg ps-10 pe-10 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute end-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 bg-[#0a0b0e] border border-white/10 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => setVisibilityFilter('all')}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-bold transition-colors ${
                      visibilityFilter === 'all'
                        ? 'bg-[#c9a86a] text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    الكل ({products.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibilityFilter('visible')}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 ${
                      visibilityFilter === 'visible'
                        ? 'bg-emerald-500 text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>ظاهر ({visibleCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibilityFilter('hidden')}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 ${
                      visibilityFilter === 'hidden'
                        ? 'bg-amber-500 text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>مخفي ({hiddenCount})</span>
                  </button>
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-[#0a0b0e] border border-white/10 focus:border-[#c9a86a] rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none min-w-[180px]"
                >
                  <option value="all">جميع الأقسام ({products.length})</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nameAr} ({products.filter((p) => p.cat === c.id).length})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products List */}
            {filteredProducts.length === 0 ? (
              <div className="bg-[#12151c] border border-white/10 rounded-2xl p-12 text-center space-y-3">
                <Search className="w-8 h-8 text-[#c9a86a] mx-auto opacity-70" />
                <h3 className="text-base font-bold text-white">لا توجد منتجات مطابقة لبحثك</h3>
                <p className="text-xs text-white/55">
                  جرّب تغيير كلمة البحث أو اختيار قسم آخر، أو أضف منتجاً جديداً.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProducts.map((product) => {
                  const imagesCount = Array.from(
                    new Set([...(product.images || []), product.img].filter(Boolean))
                  ).length;
                  return (
                    <div
                      key={product.id}
                      className={`border rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all ${
                        product.hidden
                          ? 'bg-[#0e1015] border-white/5 opacity-75 hover:opacity-100 hover:border-amber-500/30'
                          : 'bg-[#12151c] border-white/10 hover:border-[#c9a86a]/40'
                      }`}
                    >
                      {/* Right side: Image + Core Details */}
                      <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#0a0b0e] border border-white/10 shrink-0 relative">
                          <img
                            src={product.img}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${product.hidden ? 'grayscale opacity-60' : ''}`}
                          />
                        </div>

                        <div className="min-w-0 space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] bg-white/5 border border-white/10 text-[#e9d5ab] px-2 py-0.5 rounded">
                              {product.code}
                            </span>
                            <span className="text-xs text-[#c9a86a] font-medium">
                              {product.cat} · {product.sub}
                            </span>
                            {product.hidden && (
                              <span className="text-[10px] font-bold bg-rose-500/15 text-rose-300 px-2 py-0.5 rounded border border-rose-500/30 inline-flex items-center gap-1">
                                <EyeOff className="w-3 h-3" />
                                <span>مخفي عن العملاء</span>
                              </span>
                            )}
                            {product.badge && (
                              <span className="text-[10px] font-bold bg-[#c9a86a]/20 text-[#e9d5ab] px-2 py-0.5 rounded">
                                {product.badge}
                              </span>
                            )}
                            {product.packOptions && product.packOptions.length > 0 && (
                              <span className="text-[10px] font-bold bg-amber-500/15 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                                باقات جملة (50 / 100)
                              </span>
                            )}
                          </div>

                          <h3 className="text-sm sm:text-base font-bold text-white truncate">
                            {product.name}
                          </h3>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/55">
                            <span>اللون: {product.color}</span>
                            <span>المقاس: {product.size}</span>
                            <span>الإضاءة: {product.watt}</span>
                            <span className="inline-flex items-center gap-1 text-white/70">
                              <ImageIcon className="w-3.5 h-3.5 text-[#c9a86a]" />
                              {imagesCount} صور
                              {product.specsImg ? ' + صورة مواصفات' : ''}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Left side: Price + Actions */}
                      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-white/10 shrink-0">
                        <div className="text-start lg:text-end">
                          <div className="text-base font-bold font-mono text-[#c9a86a] tabular-nums">
                            {product.packOptions && product.packOptions.length > 0
                              ? `${product.packOptions[0].price} ر.س (باقة 50)`
                              : `${product.price} ر.س`}
                          </div>
                          {product.old > product.price && (
                            <div className="text-xs font-mono text-white/40 line-through tabular-nums">
                              {product.old} ر.س
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleProductVisibility(product)}
                            className={`px-3 py-2 border text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
                              product.hidden
                                ? 'bg-amber-500/15 hover:bg-emerald-500/20 text-amber-300 hover:text-emerald-300 border-amber-500/30 hover:border-emerald-500/40'
                                : 'bg-emerald-500/15 hover:bg-amber-500/20 text-emerald-300 hover:text-amber-300 border-emerald-500/30 hover:border-amber-500/40'
                            }`}
                            title={
                              product.hidden
                                ? 'المنتج مخفي — اضغط لإظهاره للعملاء'
                                : 'المنتج معروض للعملاء — اضغط لإخفائه'
                            }
                            aria-label={product.hidden ? 'إظهار المنتج' : 'إخفاء المنتج'}
                          >
                            {product.hidden ? (
                              <>
                                <EyeOff className="w-4 h-4" />
                                <span className="hidden sm:inline">مخفي</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4" />
                                <span className="hidden sm:inline">معروض</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditForm(product)}
                            className="px-3.5 py-2 bg-white/5 hover:bg-[#c9a86a] text-white hover:text-black border border-white/10 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>تعديل</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDuplicateProduct(product)}
                            className="p-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 rounded-lg transition-colors"
                            title="نسخ المنتج"
                            aria-label="نسخ المنتج"
                          >
                            <Copy className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteTarget(product)}
                            className="p-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 rounded-lg transition-colors"
                            title="حذف المنتج"
                            aria-label="حذف المنتج"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          /* ==================== STORE COPY & SHIPPING SETTINGS EDITOR ==================== */
          <form onSubmit={handleSaveSettingsDraft} className="space-y-6">
            {/* Helper notice */}
            <div className="bg-[#161922] border border-[#c9a86a]/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 text-xs">
                <p className="font-bold text-[#e9d5ab]">
                  أداة التحكم الذاتي في نصوص المتجر وتفاصيل الشحن والسياسات
                </p>
                <p className="text-white/60">
                  يمكنك تعديل أي جملة أو رقم، أو إضافة عبارات جديدة وحذف عبارات قائمة دون الرجوع للكود — اضغط "حفظ النصوص" للمعاينة الفورية، ثم "تصدير config.ts" لتثبيتها على GitHub.
                </p>
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-lg shrink-0 flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>حفظ وتطبيق الآن</span>
              </button>
            </div>

            {/* Card 1: Shipping Details, Promo Bar & Custom Banner */}
            <div className="bg-[#12151c] border border-white/10 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#c9a86a] border-b border-white/10 pb-3">
                <Truck className="w-4 h-4" />
                <span>1. تفاصيل الشحن، الشريط العلوي، وعبارات صفحة المنتج</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    الحد الأدنى للشحن المجاني (ر.س) — ضع 0 للشحن المجاني للجميع
                  </label>
                  <input
                    type="number"
                    min="0"
                    dir="ltr"
                    value={draftSettings.freeShippingThreshold}
                    onChange={(e) =>
                      setDraftSettings((s) => ({
                        ...s,
                        freeShippingThreshold: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    رسوم الشحن الثابتة (ر.س)
                  </label>
                  <input
                    type="number"
                    min="0"
                    dir="ltr"
                    value={draftSettings.shippingFee}
                    onChange={(e) =>
                      setDraftSettings((s) => ({
                        ...s,
                        shippingFee: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none"
                  />
                </div>

                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2.5 text-xs text-white/85 cursor-pointer bg-[#0a0b0e] border border-white/10 px-4 py-2.5 rounded-lg w-full">
                    <input
                      type="checkbox"
                      checked={draftSettings.showPromoBar}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, showPromoBar: e.target.checked }))
                      }
                      className="accent-[#c9a86a] w-4 h-4 rounded"
                    />
                    <span>إظهار الشريط الإعلاني العلوي (الشحن والضمان)</span>
                  </label>
                </div>

                <div className="md:col-span-2 lg:col-span-3 space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    نص الشريط الإعلاني العلوي (عربي)
                  </label>
                  <input
                    type="text"
                    value={draftSettings.promoTextAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, promoTextAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2 lg:col-span-3 space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    نص الشريط الإعلاني العلوي (إنجليزي — اختياري)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={draftSettings.promoTextEn}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, promoTextEn: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    عبارة الشحن في بطاقة المنتج
                  </label>
                  <input
                    type="text"
                    value={draftSettings.freeShippingProductNoteAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, freeShippingProductNoteAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    عبارة تهنئة الشحن المجاني في السلة
                  </label>
                  <input
                    type="text"
                    value={draftSettings.freeShippingUnlockedAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, freeShippingUnlockedAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    عبارة التوفر بالمستودع
                  </label>
                  <input
                    type="text"
                    value={draftSettings.productStockTextAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, productStockTextAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    عبارة الضمان الافتراضية
                  </label>
                  <input
                    type="text"
                    value={draftSettings.defaultWarrantyAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, defaultWarrantyAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    عبارة جودة الخامة في صفحة المنتج
                  </label>
                  <input
                    type="text"
                    value={draftSettings.productAlloyNoteAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, productAlloyNoteAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-white/80 block">
                    عبارة الضريبة تحت السعر
                  </label>
                  <input
                    type="text"
                    value={draftSettings.vatLabelAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, vatLabelAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2 lg:col-span-3 space-y-1.5">
                  <label className="text-xs font-medium text-[#e9d5ab] flex items-center gap-1.5">
                    <Megaphone className="w-3.5 h-3.5 text-[#c9a86a]" />
                    <span>إضافة تنبيه أو عرض خاص في أعلى الصفحة الرئيسية (اتركه فارغاً لإخفائه)</span>
                  </label>
                  <input
                    type="text"
                    value={draftSettings.customNoticeAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, customNoticeAr: e.target.value }))
                    }
                    placeholder="مثال: خصم إضافي 10% لطلبات المشاريع والفلل عند التواصل عبر الواتساب..."
                    className="w-full bg-[#0a0b0e] border border-[#c9a86a]/30 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Hero Headline, Stats & Trust Strip (Add/Edit/Delete) */}
            <div className="bg-[#12151c] border border-white/10 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#c9a86a] border-b border-white/10 pb-3">
                <Sparkles className="w-4 h-4" />
                <span>2. نصوص الواجهة الرئيسية (الهيرو)، الإحصائيات، وشريط الثقة</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">النص التعريفي الصغير (فوق العنوان)</label>
                  <input
                    type="text"
                    value={draftSettings.heroKickerAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, heroKickerAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">بداية العنوان الرئيسي</label>
                  <input
                    type="text"
                    value={draftSettings.heroTitlePrefixAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, heroTitlePrefixAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">الكلمات الذهبية المميزة</label>
                  <input
                    type="text"
                    value={draftSettings.heroTitleHighlightAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, heroTitleHighlightAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-[#e9d5ab] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">نهاية العنوان الرئيسي</label>
                  <input
                    type="text"
                    value={draftSettings.heroTitleSuffixAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, heroTitleSuffixAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-4 space-y-1.5">
                  <label className="text-xs text-white/75 block">الفقرة الوصفية تحت العنوان</label>
                  <textarea
                    rows={2}
                    value={draftSettings.heroSubtitleAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, heroSubtitleAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Dynamic Hero Stats (Add/Edit/Delete) */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">أرقام وإحصائيات الواجهة (إضافة / تعديل / مسح):</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftSettings((s) => ({
                        ...s,
                        heroStats: [
                          ...s.heroStats,
                          { value: 'جديد', labelAr: 'ميزة جديدة', labelEn: 'New Feature' },
                        ],
                      }))
                    }
                    className="px-3 py-1.5 bg-white/5 hover:bg-[#c9a86a] hover:text-black text-white text-xs font-bold rounded-lg border border-white/10 flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة رقم إحصائي</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {draftSettings.heroStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0a0b0e] border border-white/10 rounded-xl p-3 space-y-2 relative"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#c9a86a]">عنصر {idx + 1}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraftSettings((s) => ({
                              ...s,
                              heroStats: s.heroStats.filter((_, i) => i !== idx),
                            }))
                          }
                          className="p-1 rounded bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors"
                          title="مسح هذا العنصر"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftSettings((s) => ({
                            ...s,
                            heroStats: s.heroStats.map((it, i) =>
                              i === idx ? { ...it, value: val } : it
                            ),
                          }));
                        }}
                        placeholder="القيمة (مثال: +15,000)"
                        className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-[#c9a86a]"
                      />
                      <input
                        type="text"
                        value={stat.labelAr}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftSettings((s) => ({
                            ...s,
                            heroStats: s.heroStats.map((it, i) =>
                              i === idx ? { ...it, labelAr: val } : it
                            ),
                          }));
                        }}
                        placeholder="العنوان بالعربي"
                        className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#c9a86a]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Trust Strip Items (Add/Edit/Delete) */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">بطاقات المزايا والثقة أسفل البانر (إضافة / تعديل / مسح):</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftSettings((s) => ({
                        ...s,
                        trustStripItems: [
                          ...s.trustStripItems,
                          { titleAr: 'ميزة جديدة', descAr: 'وصف الميزة المختصر' },
                        ],
                      }))
                    }
                    className="px-3 py-1.5 bg-white/5 hover:bg-[#c9a86a] hover:text-black text-white text-xs font-bold rounded-lg border border-white/10 flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة بطاقة ثقة</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {draftSettings.trustStripItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0a0b0e] border border-white/10 rounded-xl p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#c9a86a]">بطاقة {idx + 1}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraftSettings((s) => ({
                              ...s,
                              trustStripItems: s.trustStripItems.filter((_, i) => i !== idx),
                            }))
                          }
                          className="p-1 rounded bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors"
                          title="مسح البطاقة"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={item.titleAr}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftSettings((s) => ({
                            ...s,
                            trustStripItems: s.trustStripItems.map((it, i) =>
                              i === idx ? { ...it, titleAr: val } : it
                            ),
                          }));
                        }}
                        placeholder="عنوان البطاقة"
                        className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-[#c9a86a]"
                      />
                      <input
                        type="text"
                        value={item.descAr}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftSettings((s) => ({
                            ...s,
                            trustStripItems: s.trustStripItems.map((it, i) =>
                              i === idx ? { ...it, descAr: val } : it
                            ),
                          }));
                        }}
                        placeholder="الوصف المختصر"
                        className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white/85 focus:outline-none focus:border-[#c9a86a]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 3: About Section & Warranty Clauses */}
            <div className="bg-[#12151c] border border-white/10 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#c9a86a] border-b border-white/10 pb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>3. نصوص "عن نور سكون" وبنود الضمان والاسترجاع</span>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">عنوان قسم فلسفة المتجر</label>
                  <input
                    type="text"
                    value={draftSettings.aboutTitleAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, aboutTitleAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-white/75 block">الفقرة التعريفية الأولى</label>
                    <textarea
                      rows={3}
                      value={draftSettings.aboutParagraph1Ar}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, aboutParagraph1Ar: e.target.value }))
                      }
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-white/75 block">الفقرة التعريفية الثانية</label>
                    <textarea
                      rows={3}
                      value={draftSettings.aboutParagraph2Ar}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, aboutParagraph2Ar: e.target.value }))
                      }
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-white/75 block">عنوان وثيقة الضمان</label>
                    <input
                      type="text"
                      value={draftSettings.warrantyTitleAr}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, warrantyTitleAr: e.target.value }))
                      }
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-white/75 block">الوصف الفرعي لوثيقة الضمان</label>
                    <input
                      type="text"
                      value={draftSettings.warrantySubtitleAr}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, warrantySubtitleAr: e.target.value }))
                      }
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Warranty Policies list (Add / Edit / Delete) */}
                <div className="pt-3 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">بنود الضمان والاسترجاع (إضافة / تعديل / مسح):</span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraftSettings((s) => ({
                          ...s,
                          warrantyPolicies: [
                            ...s.warrantyPolicies,
                            { titleAr: 'بند جديد', descAr: 'تفاصيل البند الجديد...' },
                          ],
                        }))
                      }
                      className="px-3 py-1.5 bg-white/5 hover:bg-[#c9a86a] hover:text-black text-white text-xs font-bold rounded-lg border border-white/10 flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة بند ضمان</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {draftSettings.warrantyPolicies.map((pol, idx) => (
                      <div
                        key={idx}
                        className="bg-[#0a0b0e] border border-white/10 rounded-xl p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-[#c9a86a]">بند {idx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setDraftSettings((s) => ({
                                ...s,
                                warrantyPolicies: s.warrantyPolicies.filter((_, i) => i !== idx),
                              }))
                            }
                            className="p-1 rounded bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors"
                            title="مسح البند"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={pol.titleAr}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraftSettings((s) => ({
                              ...s,
                              warrantyPolicies: s.warrantyPolicies.map((it, i) =>
                                i === idx ? { ...it, titleAr: val } : it
                              ),
                            }));
                          }}
                          placeholder="عنوان البند"
                          className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-[#c9a86a]"
                        />
                        <textarea
                          rows={3}
                          value={pol.descAr}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraftSettings((s) => ({
                              ...s,
                              warrantyPolicies: s.warrantyPolicies.map((it, i) =>
                                i === idx ? { ...it, descAr: val } : it
                              ),
                            }));
                          }}
                          placeholder="تفاصيل البند"
                          className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white/85 focus:outline-none focus:border-[#c9a86a]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4: Contact Info, Footer Bio, Guarantees List & CR/VAT */}
            <div className="bg-[#12151c] border border-white/10 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#c9a86a] border-b border-white/10 pb-3">
                <Store className="w-4 h-4" />
                <span>4. بيانات التواصل، الهوية، وعبارات أسفل الصفحة (الفوتر)</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">اسم المتجر (عربي)</label>
                  <input
                    type="text"
                    value={draftSettings.nameAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, nameAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">الوصف تحت الشعار</label>
                  <input
                    type="text"
                    value={draftSettings.taglineAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, taglineAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">رقم الواتساب (دولي بدون +)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={draftSettings.whatsappRaw}
                    onChange={(e) =>
                      setDraftSettings((s) => ({
                        ...s,
                        whatsappRaw: e.target.value,
                        whatsappDisplay: e.target.value,
                      }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">البريد الإلكتروني الأساسي</label>
                  <input
                    type="email"
                    dir="ltr"
                    value={draftSettings.email}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, email: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">البريد الإضافي (اختياري)</label>
                  <input
                    type="email"
                    dir="ltr"
                    value={draftSettings.secondaryEmail}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, secondaryEmail: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">الموقع / الدولة</label>
                  <input
                    type="text"
                    value={draftSettings.locationAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, locationAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">السجل التجاري</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={draftSettings.cr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, cr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">الرقم الضريبي (VAT)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={draftSettings.vat}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, vat: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-white/75 block">عبارة التوثيق (اتركها فارغة لإخفائها)</label>
                  <input
                    type="text"
                    value={draftSettings.footerVerifiedTextAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, footerVerifiedTextAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-3 space-y-1.5">
                  <label className="text-xs text-white/75 block">نبذة المتجر في التذييل</label>
                  <textarea
                    rows={2}
                    value={draftSettings.footerBioAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, footerBioAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-3 space-y-1.5">
                  <label className="text-xs text-white/75 block">نص حقوق النشر أسفل الصفحة</label>
                  <input
                    type="text"
                    value={draftSettings.footerCopyrightAr}
                    onChange={(e) =>
                      setDraftSettings((s) => ({ ...s, footerCopyrightAr: e.target.value }))
                    }
                    className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Footer Guarantees list (Add/Edit/Delete) */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">عبارات الضمان والخدمات في التذييل (إضافة / تعديل / مسح):</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftSettings((s) => ({
                        ...s,
                        footerGuarantees: [...s.footerGuarantees, 'عبارة ضمان أو شحن جديدة'],
                      }))
                    }
                    className="px-3 py-1.5 bg-white/5 hover:bg-[#c9a86a] hover:text-black text-white text-xs font-bold rounded-lg border border-white/10 flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة عبارة</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {draftSettings.footerGuarantees.map((line, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={line}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftSettings((s) => ({
                            ...s,
                            footerGuarantees: s.footerGuarantees.map((it, i) =>
                              i === idx ? val : it
                            ),
                          }));
                        }}
                        className="flex-1 bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraftSettings((s) => ({
                            ...s,
                            footerGuarantees: s.footerGuarantees.filter((_, i) => i !== idx),
                          }))
                        }
                        className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors shrink-0"
                        title="مسح العبارة"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Submit Row */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="submit"
                className="px-6 py-3 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-xl shadow-lg shadow-[#c9a86a]/20 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>حفظ وتطبيق النصوص على المتجر</span>
              </button>
              <button
                type="button"
                onClick={handleExportConfigFile}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/20 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>تصدير ملف الإعدادات config.ts</span>
              </button>
            </div>
          </form>
        )}
      </main>

      {/* ==================== 3. ADD / EDIT PRODUCT MODAL ==================== */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6"
          onClick={() => setEditorOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#12151c] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-6 text-start"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Editor Header */}
            <div className="px-6 py-5 bg-[#0e1017] border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold font-serif text-white">
                  {editingProductId ? 'تعديل بيانات المنتج' : 'إضافة منتج جديد للمتجر'}
                </h2>
                <p className="text-xs text-white/50 mt-0.5">
                  أدخل التفاصيل الأساسية والمواصفات الفنية وإدارة صور المنتج الـ 4
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-6">
              {formError && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Section 1: Basic Info & Pricing */}
              <div className="bg-[#161922] border border-white/10 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#c9a86a] border-b border-white/10 pb-2.5">
                  <Tag className="w-4 h-4" />
                  <span>1. المعلومات الأساسية والأسعار</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      اسم المنتج <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="مثال: ثريا كريستال دائرية فاخرة – ذهبي"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      التصنيف الرئيسي <span className="text-rose-400">*</span>
                    </label>
                    <select
                      value={formState.cat}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, cat: e.target.value }))
                      }
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nameAr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      التصنيف الفرعي
                    </label>
                    <input
                      type="text"
                      list="sukoon-subcategories"
                      value={formState.sub}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, sub: e.target.value }))
                      }
                      placeholder="مثال: كريستال كلاسيك، مودرن حلزوني..."
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    />
                    <datalist id="sukoon-subcategories">
                      {existingSubcategories.map((sub) => (
                        <option key={sub} value={sub} />
                      ))}
                    </datalist>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      السعر الحالي (ر.س) <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      required
                      dir="ltr"
                      value={formState.price}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, price: e.target.value }))
                      }
                      placeholder="199"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      السعر قبل الخصم (ر.س)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      dir="ltr"
                      value={formState.old}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, old: e.target.value }))
                      }
                      placeholder="260"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      شارة مميزة (اختياري)
                    </label>
                    <input
                      type="text"
                      value={formState.badge}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, badge: e.target.value }))
                      }
                      placeholder="مثال: جديد مميز، تصميم فاخر..."
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pb-2">
                    <label className="inline-flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formState.best}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, best: e.target.checked }))
                        }
                        className="accent-[#c9a86a] w-4 h-4 rounded"
                      />
                      <span>منتج مميز ومقترح</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formState.fresh}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, fresh: e.target.checked }))
                        }
                        className="accent-[#c9a86a] w-4 h-4 rounded"
                      />
                      <span>وصول حديث</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-xs text-amber-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formState.wholesaleOnly}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, wholesaleOnly: e.target.checked }))
                        }
                        className="accent-[#c9a86a] w-4 h-4 rounded"
                      />
                      <span>بيع بالباقات فقط (50 / 100)</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-xs text-rose-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formState.hidden}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, hidden: e.target.checked }))
                        }
                        className="accent-rose-500 w-4 h-4 rounded"
                      />
                      <span>إخفاء المنتج عن واجهة العملاء</span>
                    </label>
                  </div>

                  {formState.wholesaleOnly && (
                    <div className="md:col-span-2 bg-[#0e1017] border border-amber-500/25 rounded-xl p-4 space-y-3">
                      <div className="text-xs font-bold text-amber-300">
                        أسعار باقات الجملة (50 حبة و 100 حبة):
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[11px] text-white/60 block mb-1">اسم باقة 50</label>
                          <input
                            type="text"
                            value={formState.pack50Label}
                            onChange={(e) =>
                              setFormState((s) => ({ ...s, pack50Label: e.target.value }))
                            }
                            className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/60 block mb-1">سعر باقة 50 (ر.س)</label>
                          <input
                            type="number"
                            step="0.01"
                            dir="ltr"
                            value={formState.pack50Price}
                            onChange={(e) =>
                              setFormState((s) => ({ ...s, pack50Price: e.target.value }))
                            }
                            className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/60 block mb-1">السعر السابق لـ 50 (اختياري)</label>
                          <input
                            type="number"
                            step="0.01"
                            dir="ltr"
                            value={formState.pack50Old}
                            onChange={(e) =>
                              setFormState((s) => ({ ...s, pack50Old: e.target.value }))
                            }
                            className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/60 block mb-1">اسم باقة 100</label>
                          <input
                            type="text"
                            value={formState.pack100Label}
                            onChange={(e) =>
                              setFormState((s) => ({ ...s, pack100Label: e.target.value }))
                            }
                            className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/60 block mb-1">سعر باقة 100 (ر.س)</label>
                          <input
                            type="number"
                            step="0.01"
                            dir="ltr"
                            value={formState.pack100Price}
                            onChange={(e) =>
                              setFormState((s) => ({ ...s, pack100Price: e.target.value }))
                            }
                            className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/60 block mb-1">السعر السابق لـ 100 (اختياري)</label>
                          <input
                            type="number"
                            step="0.01"
                            dir="ltr"
                            value={formState.pack100Old}
                            onChange={(e) =>
                              setFormState((s) => ({ ...s, pack100Old: e.target.value }))
                            }
                            className="w-full bg-[#141720] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      الوصف التفصيلي للمنتج <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formState.desc}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, desc: e.target.value }))
                      }
                      placeholder="اكتب وصفاً فاخراً يبرز تصميم القطعة، توزيع الإضاءة، والمكان الأنسب لاستخدامها..."
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Technical Specs */}
              <div className="bg-[#161922] border border-white/10 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#c9a86a] border-b border-white/10 pb-2.5">
                  <Layers className="w-4 h-4" />
                  <span>2. المواصفات الفنية</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      كود المنتج <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      dir="ltr"
                      value={formState.code}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, code: e.target.value }))
                      }
                      placeholder="NS-114"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      المقاسات والأبعاد
                    </label>
                    <input
                      type="text"
                      value={formState.size}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, size: e.target.value }))
                      }
                      placeholder="مثال: قطر 70 سم × ارتفاع 25 سم"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      نوع الإضاءة / القدرة
                    </label>
                    <input
                      type="text"
                      value={formState.watt}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, watt: e.target.value }))
                      }
                      placeholder="مثال: 24 واط LED"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      درجة لون الإضاءة
                    </label>
                    <input
                      type="text"
                      list="sukoon-temps"
                      value={formState.temp}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, temp: e.target.value }))
                      }
                      placeholder="3000K دافئ"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    />
                    <datalist id="sukoon-temps">
                      <option value="3000K دافئ" />
                      <option value="4000K شمسي كريمي" />
                      <option value="3 إضاءات متغيرة (3000K / 4000K / 8000K)" />
                    </datalist>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      لون الهيكل
                    </label>
                    <select
                      value={
                        COLOR_OPTIONS.includes(formState.color)
                          ? formState.color
                          : 'ذهبي'
                      }
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, color: e.target.value }))
                      }
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    >
                      {COLOR_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/80 block">
                      الخامة والتشطيب
                    </label>
                    <input
                      type="text"
                      value={formState.material}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, material: e.target.value }))
                      }
                      placeholder="مثال: كريستال K9 ومعدن مطلي ذهبي"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3 space-y-1.5">
                    <label className="text-xs font-medium text-white/80 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#c9a86a]" />
                      <span>الضمان</span>
                    </label>
                    <input
                      type="text"
                      value={formState.warranty}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, warranty: e.target.value }))
                      }
                      placeholder="سنتان من الوكيل المعتمد"
                      className="w-full bg-[#0a0b0e] border border-white/15 focus:border-[#c9a86a] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Gallery Manager (3+ Product Photos + Specs Photo) */}
              <div className="bg-[#161922] border border-white/10 rounded-xl p-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#c9a86a]">
                    <ImageIcon className="w-4 h-4" />
                    <span>3. إدارة معرض الصور (3 صور للمنتج + صورة المواصفات)</span>
                  </div>
                  <button
                    type="button"
                    onClick={addGallerySlot}
                    className="px-3 py-1.5 bg-white/5 hover:bg-[#c9a86a] hover:text-black text-white text-xs font-bold rounded-lg border border-white/10 transition-colors inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة رابط صورة منتج</span>
                  </button>
                </div>

                <datalist id="sukoon-image-paths">
                  {existingImagePaths.map((p) => (
                    <option key={p} value={p} />
                  ))}
                </datalist>

                {/* Product Display Images (Slots 1..N) */}
                <div className="space-y-3">
                  <div className="text-xs text-white/60">
                    صور عرض المنتج للعملاء (الصورة رقم 1 تظهر كصورة رئيسية في بطاقة المنتج):
                  </div>

                  {formState.gallerySlots.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0e1016] border border-white/10 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center gap-3"
                    >
                      {/* Instant Image Preview */}
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#08090c] border border-white/10 shrink-0 flex items-center justify-center">
                        {imgUrl.trim() && isSafeImageSrc(imgUrl) ? (
                          <img
                            src={imgUrl.trim()}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).style.opacity = '0.25';
                            }}
                          />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-white/20" />
                        )}
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-[#e9d5ab]">
                            {idx === 0
                              ? 'الصورة 1 (الرئيسية)'
                              : `صورة المنتج ${idx + 1}`}
                          </span>
                        </div>
                        <input
                          type="text"
                          dir="ltr"
                          list="sukoon-image-paths"
                          value={imgUrl}
                          onChange={(e) => updateGallerySlot(idx, e.target.value)}
                          placeholder="/products/example.jpg أو https://..."
                          className="w-full bg-[#141720] border border-white/10 focus:border-[#c9a86a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                        />
                      </div>

                      {/* Reorder & Remove Controls */}
                      <div className="flex items-center gap-1.5 self-end sm:self-center">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveGallerySlot(idx, -1)}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-white/75"
                          title="تحريك للأعلى"
                          aria-label="تحريك للأعلى"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === formState.gallerySlots.length - 1}
                          onClick={() => moveGallerySlot(idx, 1)}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-white/75"
                          title="تحريك للأسفل"
                          aria-label="تحريك للأسفل"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeGallerySlot(idx)}
                          className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors"
                          title="حذف / تفريغ"
                          aria-label="حذف / تفريغ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dedicated 4th Slot: Specification Screen Image */}
                <div className="pt-3 border-t border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>صورة شاشة المواصفات والأبعاد (الخانة الرابعة)</span>
                    </span>
                    <span className="text-[11px] text-white/45">
                      تُحفظ منفصلة ولا تظهر داخل معرض الصور العام للعملاء
                    </span>
                  </div>

                  <div className="bg-[#0e1016] border border-amber-500/20 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#08090c] border border-white/10 shrink-0 flex items-center justify-center">
                      {formState.specsImg.trim() && isSafeImageSrc(formState.specsImg) ? (
                        <img
                          src={formState.specsImg.trim()}
                          alt="صورة المواصفات"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-white/20" />
                      )}
                    </div>

                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        dir="ltr"
                        list="sukoon-image-paths"
                        value={formState.specsImg}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, specsImg: e.target.value }))
                        }
                        placeholder="/products/specs_image.jpg (اختياري)"
                        className="w-full bg-[#141720] border border-white/10 focus:border-amber-400 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                      />
                    </div>

                    {formState.specsImg && (
                      <button
                        type="button"
                        onClick={() => setFormState((s) => ({ ...s, specsImg: '' }))}
                        className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors self-end sm:self-center"
                        title="حذف صورة المواصفات"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Editor Footer Actions */}
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white/80 text-xs font-bold rounded-xl border border-white/10 transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-[#c9a86a] to-[#b59253] text-black text-xs font-bold rounded-xl hover:brightness-110 transition-all shadow-lg shadow-[#c9a86a]/20 flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {editingProductId
                      ? 'حفظ التعديلات في المعاينة'
                      : 'إضافة المنتج وحفظه مؤقتاً'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== 4. DELETE CONFIRMATION MODAL ==================== */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md bg-[#12151c] border border-rose-500/30 rounded-2xl p-6 space-y-4 text-start shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-rose-400">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">تأكيد حذف المنتج</h3>
                <p className="text-xs text-white/55">
                  سيتم حذف المنتج من المعاينة المؤقتة ويمكنك التراجع عبر استعادة الأصلي.
                </p>
              </div>
            </div>

            <div className="bg-[#0a0b0e] border border-white/10 rounded-xl p-3 flex items-center gap-3">
              <img
                src={deleteTarget.img}
                alt=""
                className="w-12 h-12 rounded-lg object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{deleteTarget.name}</p>
                <span className="text-[11px] font-mono text-[#c9a86a]">
                  {deleteTarget.code}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/80 text-xs font-bold rounded-lg border border-white/10"
              >
                تراجع
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg"
              >
                تأكيد الحذف
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 5. RESET CONFIRMATION MODAL ==================== */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setResetConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#12151c] border border-amber-500/30 rounded-2xl p-6 space-y-4 text-start shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-amber-400">
              <RotateCcw className="w-6 h-6 shrink-0" />
              <h3 className="text-base font-bold text-white">
                استعادة بيانات المتجر الأصلية؟
              </h3>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              سيؤدي هذا الإجراء إلى مسح كافة التعديلات والإضافات المحفوظة مؤقتاً في المتصفح والعودة لملف المنتجات الأصلي.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/80 text-xs font-bold rounded-lg border border-white/10"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold rounded-lg"
              >
                نعم، استعادة الأصلي
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 6. EXPORT SUCCESS MODAL ==================== */}
      {exportSuccessOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setExportSuccessOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#12151c] border border-emerald-500/30 rounded-2xl p-6 space-y-4 text-start shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                  <FileCode2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    تم تنزيل ملف المنتجات المحدّث بنجاح
                  </h3>
                  <span className="text-xs font-mono text-emerald-400">
                    products.json
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExportSuccessOpen(false)}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#0a0b0e] border border-white/10 rounded-xl p-4 text-xs text-white/75 space-y-2 leading-relaxed">
              <p className="font-bold text-[#c9a86a]">خطوة تثبيت التعديلات نهائياً لجميع العملاء:</p>
              <p>
                1. افتح مستودع المتجر على <span className="font-mono text-white">GitHub</span>.
              </p>
              <p>
                2. ارفع الملف المنزّل <span className="font-mono text-emerald-300">products.json</span> واستبدله في المسار:
                <code className="block mt-1 px-2.5 py-1.5 rounded bg-white/5 text-[#e9d5ab] font-mono" dir="ltr">
                  src/data/products.json
                </code>
              </p>
              <p>3. اعتمد التحديث (Commit) ليظهر مباشرة لكافة زوار المتجر.</p>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyJson}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-lg border border-white/10 inline-flex items-center gap-1.5"
              >
                {copiedJson ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">تم نسخ محتوى JSON</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ محتوى الملف للحافظة</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setExportSuccessOpen(false)}
                className="px-5 py-2 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-lg"
              >
                تم، إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 7. RESET SETTINGS CONFIRMATION MODAL ==================== */}
      {resetSettingsConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setResetSettingsConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#12151c] border border-amber-500/30 rounded-2xl p-6 space-y-4 text-start shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-amber-400">
              <RotateCcw className="w-6 h-6 shrink-0" />
              <h3 className="text-base font-bold text-white">
                استعادة النصوص وتفاصيل الشحن الافتراضية؟
              </h3>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              سيتم مسح تعديلات النصوص وتفاصيل الشحن المحفوظة في المتصفح والعودة للقيم الافتراضية في ملف config.ts.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setResetSettingsConfirmOpen(false)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/80 text-xs font-bold rounded-lg border border-white/10"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleConfirmResetSettings}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold rounded-lg"
              >
                نعم، استعادة النصوص
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 8. EXPORT CONFIG.TS SUCCESS MODAL ==================== */}
      {configExportOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setConfigExportOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#12151c] border border-emerald-500/30 rounded-2xl p-6 space-y-4 text-start shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                  <FileCode2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    تم تنزيل ملف الإعدادات والنصوص المحدّث
                  </h3>
                  <span className="text-xs font-mono text-emerald-400">config.ts</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfigExportOpen(false)}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#0a0b0e] border border-white/10 rounded-xl p-4 text-xs text-white/75 space-y-2 leading-relaxed">
              <p className="font-bold text-[#c9a86a]">خطوة تثبيت النصوص وتفاصيل الشحن نهائياً لجميع العملاء:</p>
              <p>1. افتح مستودع المتجر على <span className="font-mono text-white">GitHub</span>.</p>
              <p>
                2. ارفع الملف المنزّل <span className="font-mono text-emerald-300">config.ts</span> واستبدله في المسار:
                <code className="block mt-1 px-2.5 py-1.5 rounded bg-white/5 text-[#e9d5ab] font-mono" dir="ltr">
                  src/data/config.ts
                </code>
              </p>
              <p>3. اعتمد التحديث (Commit) ليظهر مباشرة لكافة زوار المتجر.</p>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyConfig}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-lg border border-white/10 inline-flex items-center gap-1.5"
              >
                {copiedConfig ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">تم نسخ محتوى config.ts</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ كود config.ts للحافظة</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setConfigExportOpen(false)}
                className="px-5 py-2 bg-[#c9a86a] hover:bg-[#d8b87d] text-black text-xs font-bold rounded-lg"
              >
                تم، إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
