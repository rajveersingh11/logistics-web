import { Mail, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { useState } from 'react';
import { assetUrl, BRAND, buildWhatsAppUrl } from '../config/brand';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const whatsappHref = buildWhatsAppUrl(
    `Hi ${BRAND.shortName} team, I need a shifting/freight quote.`
  );

  return (
    <footer className="bg-[#0f1f38] text-[#f8fafc] pt-14 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {/* Col 1: Company + GSTIN + Socials */}
          <div>
            {!logoFailed ? (
              <div className="inline-block bg-white rounded-md px-3 py-1.5 mb-3">
                <img
                  src={assetUrl('images/logo.png')}
                  alt={BRAND.name}
                  onError={() => setLogoFailed(true)}
                  className="h-8 w-auto object-contain"
                />
              </div>
            ) : (
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-md bg-[#1b3b6f] flex items-center justify-center">
                  <Truck className="w-5 h-5 text-[#f97316]" />
                </div>
                <span className="font-heading font-extrabold text-lg text-white">
                  {BRAND.name}
                </span>
              </div>
            )}
            <p className="text-xs text-[#f8fafc]/75 leading-relaxed mb-3">
              {BRAND.tagline}. Door-to-door household relocation, enclosed vehicle carriers, and pan-India B2B FTL containers.
            </p>
            <div className="text-xs font-mono bg-white/5 border border-white/10 rounded-md px-3 py-1.5 inline-block text-[#f8fafc]/90 tabular-nums mb-4">
              GSTIN: {BRAND.gstin}
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-[#25d366] hover:text-[#0f1f38] transition-colors font-medium"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 transition-colors font-medium"
              >
                Email
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#f8fafc]/75">
              <li>
                <a href="#services" className="hover:text-[#f97316] transition-colors">
                  House &amp; Local Shifting
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#f97316] transition-colors">
                  Intercity &amp; Domestic Relocation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#f97316] transition-colors">
                  Car &amp; Bike Transport
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#f97316] transition-colors">
                  B2B Logistics &amp; FTL Trucks
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-[#f97316] transition-colors">
                  5-Layer Packaging Standard
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Top Routes */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Top Routes
            </h3>
            <ul className="space-y-2.5 text-sm text-[#f8fafc]/75">
              <li>
                <a href="#routes" className="hover:text-[#f97316] transition-colors">
                  Delhi NCR ↔ Mumbai
                </a>
              </li>
              <li>
                <a href="#routes" className="hover:text-[#f97316] transition-colors">
                  Noida ↔ Bengaluru
                </a>
              </li>
              <li>
                <a href="#routes" className="hover:text-[#f97316] transition-colors">
                  Delhi NCR ↔ Pune
                </a>
              </li>
              <li>
                <a href="#routes" className="hover:text-[#f97316] transition-colors">
                  Delhi NCR ↔ Hyderabad
                </a>
              </li>
              <li>
                <a href="#routes" className="hover:text-[#f97316] transition-colors">
                  Delhi NCR ↔ Jaipur &amp; Chandigarh
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Office Address + 24/7 Helpline */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              24/7 Dispatch &amp; Office
            </h3>
            <ul className="space-y-3 text-sm text-[#f8fafc]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  {BRAND.officeAddress}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#f97316] shrink-0" />
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="font-semibold text-white hover:text-[#f97316] tabular-nums"
                >
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#f97316] shrink-0" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-xs hover:text-[#f97316]"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-[#0f1f38] font-bold text-xs px-4 py-2.5 rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#f8fafc]/60">
          <span>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <span>Safe Packing • GPS-Tracked Fleet • Pan-India Relocation</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-[#f8fafc]/50 hover:text-[#f97316] underline cursor-pointer"
            >
              Dispatch Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
