import {
  CheckCircle2,
  Home,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
  Video,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { assetUrl, BRAND, buildWhatsAppUrl } from '../config/brand';
import { submitQuoteLead } from '../lib/supabase';

export interface QuotePrefill {
  tab?: 'packers' | 'freight';
  from?: string;
  to?: string;
  homeSize?: string;
  timestamp?: number;
}

interface HeroQuoteSectionProps {
  prefill: QuotePrefill | null;
  onOpenVideoSurvey: () => void;
}

interface QuoteConfirmation {
  refId: string;
  tab: 'packers' | 'freight';
  from: string;
  to: string;
  detailLabel: string;
  mobile: string;
  estimatedRange: string;
  whatsappUrl: string;
}

const HOME_SIZES = ['1 BHK', '2 BHK', '3 BHK', 'Office', 'Vehicle'];
const TRUCK_TYPES = [
  '14ft Closed Container',
  '17ft Closed Container',
  '20ft Closed Container',
  '32ft Closed Container',
  'Open Truck (FTL)',
];

function computeIndicativeRange(
  tab: 'packers' | 'freight',
  sizeOrTruck: string
): string {
  if (tab === 'packers') {
    switch (sizeOrTruck) {
      case '1 BHK':
        return '₹4,500 – ₹18,500';
      case '2 BHK':
        return '₹7,000 – ₹28,500';
      case '3 BHK':
        return '₹10,500 – ₹39,000';
      case 'Office':
        return '₹12,000 – ₹45,000';
      case 'Vehicle':
        return '₹4,500 – ₹14,500';
      default:
        return '₹6,500 – ₹24,000';
    }
  }
  if (sizeOrTruck.startsWith('14ft')) return '₹14,000 – ₹34,000';
  if (sizeOrTruck.startsWith('17ft')) return '₹18,500 – ₹42,000';
  if (sizeOrTruck.startsWith('20ft')) return '₹24,000 – ₹56,000';
  if (sizeOrTruck.startsWith('32ft')) return '₹36,000 – ₹78,000';
  return '₹16,000 – ₹48,000';
}

export function HeroQuoteSection({
  prefill,
  onOpenVideoSurvey,
}: HeroQuoteSectionProps) {
  const [activeTab, setActiveTab] = useState<'packers' | 'freight'>('packers');

  // Packers & Movers fields
  const [movingFrom, setMovingFrom] = useState('');
  const [movingTo, setMovingTo] = useState('');
  const [homeSize, setHomeSize] = useState('2 BHK');
  const [moveDate, setMoveDate] = useState('');
  const [packersMobile, setPackersMobile] = useState('');

  // B2B Freight fields
  const [pickupCity, setPickupCity] = useState('');
  const [dropCity, setDropCity] = useState('');
  const [truckType, setTruckType] = useState('17ft Closed Container');
  const [materialWeight, setMaterialWeight] = useState('');
  const [freightMobile, setFreightMobile] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [confirmation, setConfirmation] = useState<QuoteConfirmation | null>(
    null
  );

  // Sync external prefill (from Services cards or Popular Routes)
  useEffect(() => {
    if (!prefill) return;
    setConfirmation(null);
    setError(null);
    if (prefill.tab) setActiveTab(prefill.tab);
    if (prefill.from) {
      setMovingFrom(prefill.from);
      setPickupCity(prefill.from);
    }
    if (prefill.to) {
      setMovingTo(prefill.to);
      setDropCity(prefill.to);
    }
    if (prefill.homeSize) {
      setHomeSize(prefill.homeSize);
    }
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (activeTab === 'packers') {
      const from = movingFrom.trim();
      const to = movingTo.trim();
      const mobile = packersMobile.replace(/\D/g, '');
      if (!from || !to) {
        setError('Please enter both Moving From and Moving To cities.');
        return;
      }
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        setError('Please enter a valid 10-digit Indian mobile number.');
        return;
      }
      const refId = `BS-${Math.floor(100000 + Math.random() * 900000)}`;
      const msg = `Hi ${BRAND.shortName}, Quote Ref ${refId}\nService: Packers & Movers (${homeSize})\nFrom: ${from}\nTo: ${to}\nMove Date: ${moveDate || 'Flexible'}\nMobile: ${mobile}`;
      void submitQuoteLead({
        contact_name: `Web Lead (${refId})`,
        company_name: 'Individual / Household',
        phone_whatsapp: `+91${mobile}`,
        origin_hub: from,
        destination_hub: to,
        vehicle_type: homeSize,
        request_type: 'PACKERS_MOVERS',
        notes: `Move Date: ${moveDate || 'Flexible'}`,
      });
      setConfirmation({
        refId,
        tab: 'packers',
        from,
        to,
        detailLabel: `${homeSize} • ${moveDate || 'Flexible Date'}`,
        mobile,
        estimatedRange: computeIndicativeRange('packers', homeSize),
        whatsappUrl: buildWhatsAppUrl(msg),
      });
    } else {
      const from = pickupCity.trim();
      const to = dropCity.trim();
      const mobile = freightMobile.replace(/\D/g, '');
      if (!from || !to) {
        setError('Please enter both Pickup City and Drop City.');
        return;
      }
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        setError('Please enter a valid 10-digit Indian mobile number.');
        return;
      }
      const refId = `FTL-${Math.floor(100000 + Math.random() * 900000)}`;
      const msg = `Hi ${BRAND.shortName}, Freight Ref ${refId}\nService: B2B Freight\nTruck: ${truckType}\nWeight: ${materialWeight || 'Standard Load'}\nPickup: ${from}\nDrop: ${to}\nMobile: ${mobile}`;
      void submitQuoteLead({
        contact_name: `B2B Lead (${refId})`,
        company_name: 'B2B Freight Inquiry',
        phone_whatsapp: `+91${mobile}`,
        origin_hub: from,
        destination_hub: to,
        vehicle_type: truckType,
        request_type: 'B2B_FREIGHT',
        notes: `Weight: ${materialWeight || 'Standard Load'}`,
      });
      setConfirmation({
        refId,
        tab: 'freight',
        from,
        to,
        detailLabel: `${truckType}${materialWeight ? ` • ${materialWeight}` : ''}`,
        mobile,
        estimatedRange: computeIndicativeRange('freight', truckType),
        whatsappUrl: buildWhatsAppUrl(msg),
      });
    }
  };

  return (
    <section
      id="quote-hero"
      className="relative bg-[#0f1f38] bg-freight-grid text-[#f8fafc] overflow-hidden"
    >
      {/* Optional custom hero photo (/images/hero-logistics.png) under directional navy overlay */}
      {!heroImgFailed && (
        <>
          <img
            src={assetUrl('images/hero-logistics.png')}
            alt=""
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0f1f38]/92 via-[#0f1f38]/80 to-[#0f1f38]/55 pointer-events-none"
          />
        </>
      )}

      {/* Subtle radial navy-to-transit highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1b3b6f]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#f97316]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: Value Proposition & Trust Chips */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-[#f8fafc]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#f97316]" />
              <span>IBA-Style Packing • Pan-India Closed Containers</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white leading-[1.12] tracking-tight">
              Safe, On-Time Shifting &amp; Freight Across India
            </h1>

            <p className="text-base sm:text-lg text-[#f8fafc]/80 leading-relaxed max-w-xl">
              Transparent pricing, multi-layer packing, and GPS-tracked
              closed-body trucks—zero hidden charges.
            </p>

            {/* Trust Chips */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-white tabular-nums">
                <Star className="w-4 h-4 fill-[#f97316] text-[#f97316]" />
                {BRAND.googleRating}★ Google Rating
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-white tabular-nums">
                <CheckCircle2 className="w-4 h-4 text-[#25d366]" />
                {BRAND.totalMoves} Moves
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-white">
                <ShieldCheck className="w-4 h-4 text-[#f97316]" />
                100% Insured Option
              </span>
            </div>

            {/* Secondary Video Survey CTA */}
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenVideoSurvey}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#25d366] hover:text-[#4ade80] transition-colors cursor-pointer"
              >
                <Video className="w-4 h-4" />
                <span>Prefer showing items on WhatsApp? Book a Free Video Survey →</span>
              </button>
            </div>
          </div>

          {/* Right Side: Elevated White Quick Quote Form Card */}
          <div className="lg:col-span-5">
            <div
              id="quote-card"
              className="bg-white text-[#334155] border border-[#e2e8f0] border-t-[3px] border-t-[#f97316] rounded-[10px] shadow-2xl overflow-hidden"
            >
              {/* Dual-Tab Header */}
              <div className="grid grid-cols-2 border-b border-[#e2e8f0] bg-[#f8fafc]">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('packers');
                    setConfirmation(null);
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-2 py-3.5 px-3 text-sm font-bold transition-colors cursor-pointer border-b-2 ${
                    activeTab === 'packers'
                      ? 'bg-white text-[#1b3b6f] border-[#1b3b6f]'
                      : 'text-[#64748b] border-transparent hover:text-[#0f1f38]'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span>Packers &amp; Movers</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('freight');
                    setConfirmation(null);
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-2 py-3.5 px-3 text-sm font-bold transition-colors cursor-pointer border-b-2 ${
                    activeTab === 'freight'
                      ? 'bg-white text-[#1b3b6f] border-[#1b3b6f]'
                      : 'text-[#64748b] border-transparent hover:text-[#0f1f38]'
                  }`}
                >
                  <Truck className="w-4 h-4" />
                  <span>B2B Freight / Truck</span>
                </button>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">
                {confirmation ? (
                  <div className="space-y-4 py-2">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-[#25d366]" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 tabular-nums">
                          Estimate Ready • Ref #{confirmation.refId}
                        </span>
                        <h3 className="font-heading text-lg font-extrabold text-[#0f1f38]">
                          {confirmation.from} → {confirmation.to}
                        </h3>
                        <p className="text-xs text-[#64748b]">
                          {confirmation.detailLabel}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4">
                      <div className="text-xs font-medium text-[#64748b] mb-1">
                        Indicative Estimate Range
                      </div>
                      <div className="font-heading text-2xl font-extrabold text-[#1b3b6f] tabular-nums">
                        {confirmation.estimatedRange}
                      </div>
                      <p className="text-xs text-[#64748b] mt-1">
                        Our move coordinator will call{' '}
                        <strong className="text-[#0f1f38] tabular-nums">
                          +91 {confirmation.mobile}
                        </strong>{' '}
                        within 10 minutes with a fixed written quote.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                      <a
                        href={confirmation.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-[#0f1f38] font-bold text-sm py-3 px-4 rounded-md transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Details to WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="inline-flex items-center justify-center gap-1.5 border border-[#e2e8f0] hover:bg-[#f8fafc] text-[#334155] font-semibold text-sm py-3 px-4 rounded-md transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>New Quote</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                    {activeTab === 'packers' ? (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#334155] mb-1">
                              Moving From *
                            </label>
                            <input
                              type="text"
                              value={movingFrom}
                              onChange={(e) => setMovingFrom(e.target.value)}
                              placeholder="e.g. Noida Sector 62"
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#334155] mb-1">
                              Moving To *
                            </label>
                            <input
                              type="text"
                              value={movingTo}
                              onChange={(e) => setMovingTo(e.target.value)}
                              placeholder="e.g. Bengaluru / Pune"
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#334155] mb-1">
                              Home / Move Size
                            </label>
                            <select
                              value={homeSize}
                              onChange={(e) => setHomeSize(e.target.value)}
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            >
                              {HOME_SIZES.map((size) => (
                                <option key={size} value={size}>
                                  {size}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#334155] mb-1">
                              Tentative Move Date
                            </label>
                            <input
                              type="date"
                              value={moveDate}
                              onChange={(e) => setMoveDate(e.target.value)}
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#334155] mb-1">
                            Mobile Number (for Instant Estimate) *
                          </label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 text-sm font-medium text-[#64748b] bg-[#f8fafc] border border-r-0 border-[#e2e8f0] rounded-l-md tabular-nums">
                              +91
                            </span>
                            <input
                              type="tel"
                              inputMode="numeric"
                              maxLength={10}
                              value={packersMobile}
                              onChange={(e) => setPackersMobile(e.target.value)}
                              placeholder="10-digit mobile number"
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-r-md tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            />
                          </div>
                        </div>

                        {error && (
                          <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                            {error}
                          </p>
                        )}

                        <button
                          type="submit"
                          className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm sm:text-base py-3.5 px-5 rounded-md transition-colors shadow-sm cursor-pointer"
                        >
                          Get Instant Estimate
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#334155] mb-1">
                              Pickup City *
                            </label>
                            <input
                              type="text"
                              value={pickupCity}
                              onChange={(e) => setPickupCity(e.target.value)}
                              placeholder="e.g. Gurugram / Bhiwadi"
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#334155] mb-1">
                              Drop City *
                            </label>
                            <input
                              type="text"
                              value={dropCity}
                              onChange={(e) => setDropCity(e.target.value)}
                              placeholder="e.g. Ahmedabad / Mumbai"
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#334155] mb-1">
                              Truck Type
                            </label>
                            <select
                              value={truckType}
                              onChange={(e) => setTruckType(e.target.value)}
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            >
                              {TRUCK_TYPES.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#334155] mb-1">
                              Approx. Material Weight
                            </label>
                            <input
                              type="text"
                              value={materialWeight}
                              onChange={(e) => setMaterialWeight(e.target.value)}
                              placeholder="e.g. 4.5 Tons / 12 Pallets"
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#334155] mb-1">
                            Dispatch / Contact Mobile *
                          </label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 text-sm font-medium text-[#64748b] bg-[#f8fafc] border border-r-0 border-[#e2e8f0] rounded-l-md tabular-nums">
                              +91
                            </span>
                            <input
                              type="tel"
                              inputMode="numeric"
                              maxLength={10}
                              value={freightMobile}
                              onChange={(e) => setFreightMobile(e.target.value)}
                              placeholder="10-digit mobile number"
                              className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-r-md tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                            />
                          </div>
                        </div>

                        {error && (
                          <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                            {error}
                          </p>
                        )}

                        <button
                          type="submit"
                          className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm sm:text-base py-3.5 px-5 rounded-md transition-colors shadow-sm cursor-pointer"
                        >
                          Get Freight Rate
                        </button>
                      </>
                    )}

                    <p className="text-[11px] text-center text-[#64748b]">
                      100% spam-free • Written quote shared in 10 mins • No obligation
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
