import { ArrowRight, CheckCircle2, Clock, MapPin, ShieldCheck, Truck, X } from 'lucide-react';
import { useEffect } from 'react';
import { BRAND } from '../config/brand';
import type { RouteCorridor } from '../data/logisticsData';

interface CorridorSeoModalProps {
  route: RouteCorridor | null;
  onClose: () => void;
  onRequestQuote: (route: RouteCorridor) => void;
}

export function CorridorSeoModal({
  route,
  onClose,
  onRequestQuote,
}: CorridorSeoModalProps) {
  useEffect(() => {
    if (!route) return;
    const prevTitle = document.title;
    document.title = `${route.from} to ${route.to} Packers & Movers | ${BRAND.name}`;
    return () => {
      document.title = prevTitle;
    };
  }, [route]);

  if (!route) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1f38]/75 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="corridor-seo-title"
    >
      <div className="bg-white border border-[#e2e8f0] rounded-[10px] w-full max-w-2xl shadow-2xl overflow-hidden my-auto">
        <div className="bg-[#0f1f38] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#f97316]" />
            <h3 id="corridor-seo-title" className="font-heading font-bold text-base">
              {route.from} ↔ {route.to} Relocation &amp; Freight Guide
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close corridor guide"
            className="text-white/75 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 text-[#334155]">
          <div className="grid grid-cols-3 gap-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 text-center">
            <div>
              <span className="text-[11px] text-[#64748b] block">Transit Time</span>
              <strong className="font-heading text-sm sm:text-base text-[#0f1f38] inline-flex items-center gap-1 mt-0.5 tabular-nums">
                <Clock className="w-4 h-4 text-[#1b3b6f]" />
                {route.transitTime}
              </strong>
            </div>
            <div>
              <span className="text-[11px] text-[#64748b] block">Starting Rate</span>
              <strong className="font-heading text-sm sm:text-base text-[#f97316] mt-0.5 block tabular-nums">
                {route.startingRate}
              </strong>
            </div>
            <div>
              <span className="text-[11px] text-[#64748b] block">Fleet Type</span>
              <strong className="font-heading text-sm sm:text-base text-[#0f1f38] inline-flex items-center gap-1 mt-0.5">
                <Truck className="w-4 h-4 text-[#1b3b6f]" />
                Closed GPS
              </strong>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <h4 className="font-heading font-bold text-[#0f1f38]">
              Door-to-Door {route.from} to {route.to} Packers &amp; Movers
            </h4>
            <p className="text-xs sm:text-sm text-[#64748b] leading-relaxed">
              {BRAND.name} operates scheduled daily closed-container dispatches between{' '}
              <strong>{route.from}</strong> and <strong>{route.to}</strong>. Whether you are shifting a 1 BHK–4 BHK home, transporting a car/bike, or booking a 14ft–32ft B2B Full Truck Load, every consignment includes 5-layer packing, tamper-proof sealing, and live GPS tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-start gap-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-3">
              <CheckCircle2 className="w-4 h-4 text-[#25d366] shrink-0 mt-0.5" />
              <span>
                <strong>Zero Hidden Charges:</strong> Written fixed quote after a 10-minute WhatsApp video survey.
              </span>
            </div>
            <div className="flex items-start gap-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-3">
              <ShieldCheck className="w-4 h-4 text-[#1b3b6f] shrink-0 mt-0.5" />
              <span>
                <strong>GST Billing &amp; Insurance:</strong> Full GST invoice + optional all-risk transit coverage.
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onRequestQuote(route)}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm py-3 px-4 rounded-md transition-colors cursor-pointer"
            >
              <span>Get Instant Rate for {route.to}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="border border-[#e2e8f0] hover:bg-[#f8fafc] text-[#334155] font-semibold text-sm py-3 px-4 rounded-md cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
