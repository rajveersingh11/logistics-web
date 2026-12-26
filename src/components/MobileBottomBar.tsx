import { FileText, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

interface MobileBottomBarProps {
  onGetQuote: () => void;
}

export function MobileBottomBar({ onGetQuote }: MobileBottomBarProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.shortName}, I'd like an instant shifting/freight quote.`
  );

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#e2e8f0] shadow-[0_-4px_16px_rgba(15,31,56,0.08)] px-3 py-2 grid grid-cols-3 gap-2">
      <a
        href={`tel:${BRAND.phoneRaw}`}
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-[#0f1f38] text-white font-semibold text-xs"
      >
        <Phone className="w-4 h-4 text-[#f97316]" />
        <span>Call Now</span>
      </a>

      <button
        type="button"
        onClick={onGetQuote}
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-xs cursor-pointer"
      >
        <FileText className="w-4 h-4" />
        <span>Get Quote</span>
      </button>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-[#25d366] text-[#0f1f38] font-bold text-xs"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
