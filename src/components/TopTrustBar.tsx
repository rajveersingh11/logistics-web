import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BRAND } from '../config/brand';

interface TopTrustBarProps {
  onOpenTracking: () => void;
}

export function TopTrustBar({ onOpenTracking }: TopTrustBarProps) {
  return (
    <div className="bg-[#0f1f38] text-[#f8fafc] border-b border-white/10 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-center sm:text-left text-[#f8fafc]/90">
          <ShieldCheck className="w-3.5 h-3.5 text-[#f97316] shrink-0 hidden sm:block" />
          <span>
            GST Registered <span className="text-white/40 mx-1">•</span> Transit
            Insurance Available <span className="text-white/40 mx-1">•</span>{' '}
            GPS-Tracked Fleet <span className="text-white/40 mx-1">•</span> 24/7
            Dispatch Support
          </span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#f8fafc] hover:text-[#f97316] transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#f97316]" />
            <span>{BRAND.phoneDisplay}</span>
          </a>
          <span className="text-white/30">|</span>
          <button
            type="button"
            onClick={onOpenTracking}
            className="inline-flex items-center gap-1.5 font-medium text-[#f8fafc] hover:text-[#f97316] transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#f97316]" />
            <span>Track Shipment</span>
          </button>
        </div>
      </div>
    </div>
  );
}
