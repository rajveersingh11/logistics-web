import {
  Box,
  Calculator,
  FileText,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { submitQuoteLead } from '../lib/supabase';
import {
  CITIES,
  INVENTORY_CATALOG,
  ROOM_CATEGORIES,
  type CityName,
  type RoomCategory,
} from '../data/inventoryCatalog';
import {
  calculateDetailedQuote,
  formatINR,
  type FloorAccess,
  type MoveMode,
  type SavedQuoteRecord,
} from '../utils/quoteCalculator';

interface InventoryCalculatorSectionProps {
  onGenerateWrittenQuote: (record: SavedQuoteRecord) => void;
}

const PRESETS: Record<'1 BHK' | '2 BHK' | '3 BHK', Record<string, number>> = {
  '1 BHK': {
    'sofa-2': 1,
    'coffee-table': 1,
    'led-tv': 1,
    'king-bed': 1,
    mattress: 1,
    wardrobe: 1,
    'fridge-double': 1,
    'washing-machine': 1,
    'gas-stove': 1,
    'carton-box': 6,
  },
  '2 BHK': {
    'sofa-3': 1,
    'coffee-table': 1,
    'tv-unit': 1,
    'led-tv': 1,
    'ac-split': 1,
    'king-bed': 2,
    mattress: 2,
    wardrobe: 2,
    'study-desk': 1,
    'dining-4': 1,
    'fridge-double': 1,
    microwave: 1,
    'gas-stove': 1,
    'washing-machine': 1,
    'carton-box': 12,
  },
  '3 BHK': {
    'sofa-3': 1,
    'sofa-2': 1,
    'coffee-table': 1,
    'tv-unit': 1,
    'led-tv': 2,
    'ac-split': 2,
    'king-bed': 2,
    'single-bed': 1,
    mattress: 3,
    wardrobe: 3,
    'dressing-table': 1,
    'study-desk': 1,
    'dining-6': 1,
    'fridge-double': 1,
    microwave: 1,
    'gas-stove': 1,
    'washing-machine': 1,
    'ro-purifier': 1,
    'carton-box': 18,
  },
};

export function InventoryCalculatorSection({
  onGenerateWrittenQuote,
}: InventoryCalculatorSectionProps) {
  const [fromCity, setFromCity] = useState<CityName>('Delhi NCR / Noida');
  const [toCity, setToCity] = useState<CityName>('Bengaluru');
  const [activeRoom, setActiveRoom] = useState<RoomCategory>('Living Room');
  const [searchTerm, setSearchTerm] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>(
    PRESETS['2 BHK']
  );
  const [pickupFloor, setPickupFloor] = useState<FloorAccess>('ground_or_lift');
  const [dropFloor, setDropFloor] = useState<FloorAccess>('ground_or_lift');
  const [moveMode, setMoveMode] = useState<MoveMode>('dedicated');
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [declaredValue, setDeclaredValue] = useState(250000);

  const breakdown = useMemo(
    () =>
      calculateDetailedQuote({
        fromCity,
        toCity,
        quantities,
        pickupFloor,
        dropFloor,
        moveMode,
        includeInsurance,
        declaredValue,
      }),
    [
      fromCity,
      toCity,
      quantities,
      pickupFloor,
      dropFloor,
      moveMode,
      includeInsurance,
      declaredValue,
    ]
  );

  const visibleItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return INVENTORY_CATALOG.filter((item) => {
      if (q) return item.name.toLowerCase().includes(q);
      return item.category === activeRoom;
    });
  }, [activeRoom, searchTerm]);

  const adjustQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, Math.min(50, (prev[id] ?? 0) + delta));
      return { ...prev, [id]: next };
    });
  };

  const handleLockWrittenQuote = () => {
    if (breakdown.totalItems === 0) return;
    const record: SavedQuoteRecord = {
      id: `GW-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      fromCity,
      toCity,
      distanceKm: breakdown.distanceKm,
      recommendedTruck: breakdown.recommendedTruck,
      moveMode,
      pickupFloor,
      dropFloor,
      includeInsurance,
      declaredValue,
      breakdown,
    };
    void submitQuoteLead({
      contact_name: `Calculator Quote (${record.id})`,
      company_name: 'Inventory Calculator',
      phone_whatsapp: 'Pending WhatsApp',
      origin_hub: fromCity,
      destination_hub: toCity,
      vehicle_type: `${breakdown.recommendedTruck} (${moveMode})`,
      request_type: 'WRITTEN_QUOTE',
      notes: `${breakdown.totalItems} items | ${breakdown.totalCft} CFT | Est: ${formatINR(breakdown.totalEstimate)}`,
    });
    onGenerateWrittenQuote(record);
  };

  const whatsappSummaryUrl = buildWhatsAppUrl(
    `Hi ${BRAND.shortName}, I calculated an inventory estimate:\nRoute: ${fromCity} → ${toCity} (~${breakdown.distanceKm} km)\nItems: ${breakdown.totalItems} (${breakdown.totalCft} CFT)\nTruck: ${breakdown.recommendedTruck} (${moveMode === 'dedicated' ? 'Dedicated' : 'Shared Part-Load'})\nEstimated Total (incl. GST): ${formatINR(breakdown.totalEstimate)}`
  );

  return (
    <section
      id="calculator"
      className="py-14 sm:py-18 bg-white border-t border-[#e2e8f0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1b3b6f] bg-[#1b3b6f]/10 px-3 py-1 rounded-full mb-3">
              <Calculator className="w-3.5 h-3.5" />
              <span>Phase 2 • Interactive Cost &amp; Truck Calculator</span>
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f1f38] tracking-tight">
              Build Your Room-by-Room Moving Estimate
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748b]">
              Select a quick BHK preset or customize your exact items to get an itemized cost breakdown, recommended container size, and printable written quote.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#64748b] mr-1">
              Quick Preset:
            </span>
            {(['1 BHK', '2 BHK', '3 BHK'] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setQuantities(PRESETS[preset])}
                className="px-3 py-1.5 rounded-md text-xs font-semibold border border-[#e2e8f0] bg-[#f8fafc] hover:border-[#1b3b6f] hover:text-[#1b3b6f] transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setQuantities({})}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold text-[#64748b] hover:text-[#0f1f38] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left 7 Cols: Route, Floor & Inventory Picker */}
          <div className="lg:col-span-7 space-y-6">
            {/* Route & Access Controls */}
            <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-[10px] p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Pickup City
                  </label>
                  <select
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value as CityName)}
                    className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Drop City
                  </label>
                  <select
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value as CityName)}
                    className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Pickup Floor / Lift
                  </label>
                  <select
                    value={pickupFloor}
                    onChange={(e) =>
                      setPickupFloor(e.target.value as FloorAccess)
                    }
                    className="w-full px-3 py-2 text-xs font-medium border border-[#e2e8f0] rounded-md bg-white"
                  >
                    <option value="ground_or_lift">Ground / Lift Available</option>
                    <option value="floor_1_2">1st–2nd Floor (No Lift)</option>
                    <option value="floor_3_plus">3rd+ Floor (No Lift)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Drop Floor / Lift
                  </label>
                  <select
                    value={dropFloor}
                    onChange={(e) =>
                      setDropFloor(e.target.value as FloorAccess)
                    }
                    className="w-full px-3 py-2 text-xs font-medium border border-[#e2e8f0] rounded-md bg-white"
                  >
                    <option value="ground_or_lift">Ground / Lift Available</option>
                    <option value="floor_1_2">1st–2nd Floor (No Lift)</option>
                    <option value="floor_3_plus">3rd+ Floor (No Lift)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Container Mode
                  </label>
                  <select
                    value={moveMode}
                    onChange={(e) => setMoveMode(e.target.value as MoveMode)}
                    className="w-full px-3 py-2 text-xs font-medium border border-[#e2e8f0] rounded-md bg-white"
                  >
                    <option value="dedicated">Dedicated Container</option>
                    <option value="shared">Shared Part-Load (-28%)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Room Tabs & Search */}
            <div className="bg-white border border-[#e2e8f0] rounded-[10px] overflow-hidden">
              <div className="p-3 sm:p-4 bg-[#f8fafc] border-b border-[#e2e8f0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {ROOM_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveRoom(cat);
                        setSearchTerm('');
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        activeRoom === cat && !searchTerm
                          ? 'bg-[#1b3b6f] text-white'
                          : 'bg-white border border-[#e2e8f0] text-[#334155] hover:border-[#1b3b6f]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative sm:w-48">
                  <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search items..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#e2e8f0] rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30"
                  />
                </div>
              </div>

              <div className="divide-y divide-[#e2e8f0] max-h-[380px] overflow-y-auto">
                {visibleItems.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className={`px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                        qty > 0 ? 'bg-[#1b3b6f]/[0.03]' : 'hover:bg-[#f8fafc]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#0f1f38]">
                            {item.name}
                          </span>
                          {item.isFragile && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                              Fragile
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#64748b] tabular-nums">
                          {item.cft} cu. ft. / unit
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name}`}
                          onClick={() => adjustQty(item.id, -1)}
                          disabled={qty === 0}
                          className="w-7 h-7 rounded-md border border-[#e2e8f0] bg-white flex items-center justify-center text-[#334155] hover:bg-[#f8fafc] disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-[#0f1f38] tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name}`}
                          onClick={() => adjustQty(item.id, 1)}
                          className="w-7 h-7 rounded-md border border-[#1b3b6f] bg-[#1b3b6f] text-white flex items-center justify-center hover:bg-[#0f1f38] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Live Sticky Estimate Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#0f1f38] text-[#f8fafc] rounded-[10px] border border-[#0f1f38] shadow-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#f97316] font-semibold">
                    Live Estimate Breakdown
                  </span>
                  <h3 className="font-heading font-bold text-base text-white">
                    {fromCity} → {toCity}
                  </h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white tabular-nums">
                  ~{breakdown.distanceKm} km
                </span>
              </div>

              <div className="p-5 space-y-4">
                {/* Volume & Recommended Truck */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-white/70 mb-1">
                      <Box className="w-3.5 h-3.5 text-[#f97316]" />
                      <span>Volume / Items</span>
                    </div>
                    <div className="font-heading font-bold text-sm text-white tabular-nums">
                      {breakdown.totalCft} CFT ({breakdown.totalItems})
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-white/70 mb-1">
                      <Truck className="w-3.5 h-3.5 text-[#f97316]" />
                      <span>Recommended Truck</span>
                    </div>
                    <div className="font-heading font-bold text-sm text-white">
                      {breakdown.recommendedTruck}
                    </div>
                  </div>
                </div>

                {/* Insurance Toggle */}
                <div className="bg-white/5 border border-white/10 rounded-lg p-3.5 space-y-2.5">
                  <label className="flex items-center justify-between gap-2 cursor-pointer">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                      <ShieldCheck className="w-4 h-4 text-[#25d366]" />
                      All-Risk Transit Insurance (2%)
                    </span>
                    <input
                      type="checkbox"
                      checked={includeInsurance}
                      onChange={(e) => setIncludeInsurance(e.target.checked)}
                      className="w-4 h-4 accent-[#f97316] cursor-pointer"
                    />
                  </label>
                  {includeInsurance && (
                    <div>
                      <div className="flex justify-between text-[11px] text-white/75 mb-1 tabular-nums">
                        <span>Declared Goods Value</span>
                        <span className="font-semibold text-white">
                          {formatINR(declaredValue)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={50000}
                        max={1000000}
                        step={25000}
                        value={declaredValue}
                        onChange={(e) =>
                          setDeclaredValue(Number(e.target.value))
                        }
                        className="w-full accent-[#f97316] cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                {/* Itemized INR Breakdown */}
                <dl className="space-y-2 text-xs border-t border-white/10 pt-3.5">
                  <div className="flex justify-between">
                    <dt className="text-white/75">5-Layer Packing &amp; Crating</dt>
                    <dd className="font-semibold tabular-nums">
                      {formatINR(breakdown.packingCost)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-white/75">
                      Container Transport ({moveMode === 'dedicated' ? 'Dedicated' : 'Shared'})
                    </dt>
                    <dd className="font-semibold tabular-nums">
                      {formatINR(breakdown.transportCost)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-white/75">Loading, Unloading &amp; Floor</dt>
                    <dd className="font-semibold tabular-nums">
                      {formatINR(breakdown.labourFloorCost)}
                    </dd>
                  </div>
                  {includeInsurance && (
                    <div className="flex justify-between">
                      <dt className="text-white/75">Transit Insurance (2%)</dt>
                      <dd className="font-semibold tabular-nums">
                        {formatINR(breakdown.insuranceCost)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-white/75">GST (5% GTA Standard)</dt>
                    <dd className="font-semibold tabular-nums">
                      {formatINR(breakdown.gstAmount)}
                    </dd>
                  </div>
                </dl>

                {/* Total */}
                <div className="border-t border-white/15 pt-3.5 flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-white">
                    Estimated Total
                  </span>
                  <span className="font-heading text-2xl font-extrabold text-[#f97316] tabular-nums">
                    {formatINR(breakdown.totalEstimate)}
                  </span>
                </div>

                {/* Actions */}
                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    disabled={breakdown.totalItems === 0}
                    onClick={handleLockWrittenQuote}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-50 text-white font-bold text-sm py-3 px-4 rounded-md transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Lock &amp; Print Written Quote</span>
                  </button>
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-[#0f1f38] font-bold text-sm py-3 px-4 rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Inventory to WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
