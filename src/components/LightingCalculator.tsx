import React, { useState } from 'react';
import { 
  Calculator, 
  Lightbulb, 
  Maximize2, 
  Sparkles, 
  Layers, 
  ArrowLeft, 
  ArrowRight,
  Info
} from 'lucide-react';
import { Product } from '../types';

interface LightingCalculatorProps {
  onFilterMatching: (category: string) => void;
  lang: 'ar' | 'en';
}

interface RoomPreset {
  id: string;
  nameAr: string;
  nameEn: string;
  defaultLength: number;
  defaultWidth: number;
  lux: number;
  kelvin: string;
  descAr: string;
  descEn: string;
}

const ROOM_PRESETS: RoomPreset[] = [
  {
    id: 'majlis',
    nameAr: 'المجلس وصالة الاستقبال',
    nameEn: 'Majlis & Grand Living',
    defaultLength: 7,
    defaultWidth: 5,
    lux: 250,
    kelvin: '3000K (أصفر دافئ مريح)',
    descAr: 'يحتاج المجلس توزيعاً ضوئياً فخماً يجمع بين ثريا مركزية بهيجة وأباليك جدارية هادئة لمنع التوهج.',
    descEn: 'Requires regal multi-layer lighting with a prominent central chandelier and warm accent sconces.',
  },
  {
    id: 'dining',
    nameAr: 'غرفة وطاولة الطعام',
    nameEn: 'Dining Room',
    defaultLength: 5,
    defaultWidth: 4,
    lux: 300,
    kelvin: '3000K (دافئ يبرز ألوان الأطباق)',
    descAr: 'تثبيت معلقة أو ثريا طولية بارتفاع 75-85 سم فوق سطح طاولة الطعام لإضاءة مباشرة ومريحة.',
    descEn: 'Suspended pendant cluster 75-85 cm above table surface for focused dining intimacy.',
  },
  {
    id: 'bedroom',
    nameAr: 'غرفة النوم الرئيسية',
    nameEn: 'Master Bedroom',
    defaultLength: 5,
    defaultWidth: 4,
    lux: 150,
    kelvin: '3000K (إضاءة هادئة للاسترخاء)',
    descAr: 'تفضيل الإضاءة غير المباشرة (مخفية) مع أباجورات جانبية للقراءة لتجنب إجهاد العين قبل النوم.',
    descEn: 'Subdued indirect ambient light with dedicated bedside reading lamps.',
  },
  {
    id: 'kitchen',
    nameAr: 'المطبخ ومنطقة التحضير',
    nameEn: 'Kitchen & Island',
    defaultLength: 4,
    defaultWidth: 3.5,
    lux: 400,
    kelvin: '4000K (أبيض محايد نقي)',
    descAr: 'إضاءة واضحة وموزعة فوق أسطح العمل والكاونتر بدون ظلال مع ألوان إضاءة طبيعية.',
    descEn: 'High CRI 4000K task lighting focused directly on worktops without casting shadows.',
  },
  {
    id: 'corridor',
    nameAr: 'الممر والمدخل الرئيسي',
    nameEn: 'Foyer & Hallways',
    defaultLength: 6,
    defaultWidth: 2,
    lux: 180,
    kelvin: '3000K (ترحيبي جذاب)',
    descAr: 'استخدام أباليك جدارية موجهة أو سبوتات غاطسة سكون لإعطاء اتساع بصري للمسار.',
    descEn: 'Linear rhythm of anti-glare downlights and architectural sconces for spacious hallway depth.',
  },
];

export const LightingCalculator: React.FC<LightingCalculatorProps> = ({
  onFilterMatching,
  lang,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const [selectedRoom, setSelectedRoom] = useState<RoomPreset>(ROOM_PRESETS[0]);
  const [length, setLength] = useState<number>(selectedRoom.defaultLength);
  const [width, setWidth] = useState<number>(selectedRoom.defaultWidth);

  const handleRoomChange = (room: RoomPreset) => {
    setSelectedRoom(room);
    setLength(room.defaultLength);
    setWidth(room.defaultWidth);
  };

  // Calculations
  const area = Math.round(length * width * 10) / 10;
  const totalLumens = Math.round(area * selectedRoom.lux);
  // An average high-efficiency downlight is ~600 lumens
  const recommendedSpotlights = Math.max(2, Math.round(totalLumens / 600));
  // Architectural formula for central chandelier diameter in cm: (Length in m + Width in m) * 10
  const idealChandelierDiameter = Math.round((length + width) * 10);

  return (
    <section className="py-12 lg:py-16 bg-[#0c0d10] border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/20 text-[#c9a86a] text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            <span>{isAr ? 'أداة هندسية حصرية' : 'Architectural Engineering Tool'}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-white tracking-tight">
            {isAr ? 'حاسبة الإنارة والمقاسات الذكية' : 'Smart Room Lighting & Size Calculator'}
          </h2>

          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
            {isAr
              ? 'احسب عدد اللومن المناسب، مقاس الثريا المثالي لمجلسك، وعدد وحدات السبوت لايت المطلوبة وفق المعايير المعمارية العالمية.'
              : 'Calculate recommended lumens, ideal chandelier diameter, and spotlight counts based on architectural lighting standards.'}
          </p>
        </div>

        {/* Room Presets Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {ROOM_PRESETS.map((room) => {
            const isSelected = selectedRoom.id === room.id;
            return (
              <button
                key={room.id}
                onClick={() => handleRoomChange(room)}
                className={`p-3.5 rounded-xl border text-center transition-all flex flex-col items-center gap-2 ${
                  isSelected
                    ? 'border-[#c9a86a] bg-[#c9a86a]/15 text-[#e9d5ab] shadow-md shadow-[#c9a86a]/10'
                    : 'border-white/10 bg-[#14161c] text-white/70 hover:border-white/20 hover:text-white'
                }`}
              >
                <Layers className={`w-5 h-5 ${isSelected ? 'text-[#c9a86a]' : 'text-white/40'}`} />
                <span className="text-xs font-bold">{isAr ? room.nameAr : room.nameEn}</span>
              </button>
            );
          })}
        </div>

        {/* Dimension Controls & Output Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls (5 cols) */}
          <div className="lg:col-span-5 bg-[#14161c] border border-white/10 rounded-2xl p-6 space-y-6 flex flex-col justify-between text-start">
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#c9a86a] flex items-center gap-2">
                <Maximize2 className="w-4 h-4" />
                <span>{isAr ? 'أبعاد الغرفة (بالمتر)' : 'Room Dimensions (Meters)'}</span>
              </h3>

              {/* Length Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-white">
                  <span>{isAr ? 'طول الغرفة:' : 'Room Length:'}</span>
                  <span className="font-mono font-bold text-[#c9a86a] tabular-nums">{length} م</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="16"
                  step="0.5"
                  value={length}
                  onChange={(e) => setLength(parseFloat(e.target.value))}
                  className="w-full accent-[#c9a86a] cursor-pointer"
                />
              </div>

              {/* Width Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-white">
                  <span>{isAr ? 'عرض الغرفة:' : 'Room Width:'}</span>
                  <span className="font-mono font-bold text-[#c9a86a] tabular-nums">{width} م</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="12"
                  step="0.5"
                  value={width}
                  onChange={(e) => setWidth(parseFloat(e.target.value))}
                  className="w-full accent-[#c9a86a] cursor-pointer"
                />
              </div>

              {/* Calculated Area Tag */}
              <div className="bg-[#181b24] p-3 rounded-xl border border-white/5 flex items-center justify-between text-xs">
                <span className="text-white/60">{isAr ? 'المساحة الإجمالية للمكان:' : 'Total Calculated Area:'}</span>
                <span className="font-mono font-bold text-white text-sm tabular-nums">{area} م²</span>
              </div>
            </div>

            {/* Room lighting architectural advice */}
            <div className="p-3.5 bg-black/40 rounded-xl border border-white/5 space-y-1 text-xs text-white/70">
              <div className="flex items-center gap-1.5 text-[#c9a86a] font-semibold">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'نصيحة مهندسي نور سكون:' : 'Design Advisory:'}</span>
              </div>
              <p className="leading-relaxed">
                {isAr ? selectedRoom.descAr : selectedRoom.descEn}
              </p>
            </div>
          </div>

          {/* Results Output (7 cols) */}
          <div className="lg:col-span-7 bg-[#14161c] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 text-start">
            <div className="space-y-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#c9a86a] flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'المقترحات والنتائج الهندسية' : 'Engineering Recommendations'}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Result 1: Chandelier Diameter */}
                <div className="bg-[#181b24] p-4 rounded-xl border border-white/5 space-y-1">
                  <span className="text-xs text-white/50 block">
                    {isAr ? 'قطر الثريا المركزية الموصى به:' : 'Ideal Chandelier Diameter:'}
                  </span>
                  <span className="text-2xl font-bold font-mono text-[#c9a86a] tabular-nums">
                    {idealChandelierDiameter} سم
                  </span>
                  <span className="text-[11px] text-white/40 block">
                    {isAr ? '(المعادلة المعمارية: الطول + العرض × 10)' : 'Formula: (L + W) × 10 cm'}
                  </span>
                </div>

                {/* Result 2: Recommended Spotlights */}
                <div className="bg-[#181b24] p-4 rounded-xl border border-white/5 space-y-1">
                  <span className="text-xs text-white/50 block">
                    {isAr ? 'عدد سبوتات سكون المقترحة:' : 'Recommended Downlights:'}
                  </span>
                  <span className="text-2xl font-bold font-mono text-[#c9a86a] tabular-nums">
                    {recommendedSpotlights} سبوت
                  </span>
                  <span className="text-[11px] text-white/40 block">
                    {isAr ? 'بالمسافات القياسية (1.2م - 1.5م بين النقط)' : 'Standard spacing 1.2m - 1.5m'}
                  </span>
                </div>

                {/* Result 3: Total Lumens */}
                <div className="bg-[#181b24] p-4 rounded-xl border border-white/5 space-y-1">
                  <span className="text-xs text-white/50 block">
                    {isAr ? 'إجمالي شدة اللومن المطلوبة:' : 'Total Recommended Lumens:'}
                  </span>
                  <span className="text-2xl font-bold font-mono text-white tabular-nums">
                    {totalLumens} لومن
                  </span>
                  <span className="text-[11px] text-white/40 block">
                    {isAr ? `(بمعيار ${selectedRoom.lux} Lux لهذه المساحة)` : `${selectedRoom.lux} Lux standard`}
                  </span>
                </div>

                {/* Result 4: Recommended Kelvin */}
                <div className="bg-[#181b24] p-4 rounded-xl border border-white/5 space-y-1">
                  <span className="text-xs text-white/50 block">
                    {isAr ? 'درجة لون الإضاءة الموصى بها:' : 'Recommended Color Temp:'}
                  </span>
                  <span className="text-base font-bold text-[#e9d5ab] block">
                    {selectedRoom.kelvin}
                  </span>
                  <span className="text-[11px] text-white/40 block">
                    {isAr ? 'تمنح الشعور بالراحة والهدوء' : 'Warm atmospheric clarity'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action to Filter Catalog */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-white/60">
                {isAr
                  ? 'هل ترغب في استعراض الثريات والسبوتات المطابقة لهذه الحسبة؟'
                  : 'Would you like to browse products matching these room calculations?'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onFilterMatching('ثريات ونجف')}
                  className="px-4 py-2 bg-[#c9a86a] text-black text-xs font-bold rounded-lg hover:brightness-110 transition-all flex items-center gap-1.5"
                >
                  <span>{isAr ? 'استعراض الثريات المناسبة' : 'Matching Chandeliers'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onFilterMatching('سبوت وإضاءة موجهة')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-lg transition-colors"
                >
                  <span>{isAr ? 'استعراض السبوتات' : 'Spotlights'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
