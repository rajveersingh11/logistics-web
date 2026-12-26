import { History, Menu, Truck, X } from 'lucide-react';
import { useState } from 'react';
import { assetUrl, BRAND, NAV_LINKS } from '../config/brand';

interface NavbarProps {
  onGetQuote: () => void;
  savedQuotesCount: number;
  onOpenSavedQuotes: () => void;
}

export function Navbar({
  onGetQuote,
  savedQuotesCount,
  onOpenSavedQuotes,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          {!logoFailed ? (
            <img
              src={assetUrl('images/logo.png')}
              alt={BRAND.name}
              onError={() => setLogoFailed(true)}
              className="h-9 sm:h-10 w-auto object-contain"
            />
          ) : (
            <>
              <div className="w-9 h-9 rounded-md bg-[#1b3b6f] flex items-center justify-center text-white shadow-xs">
                <Truck className="w-5 h-5 text-[#f97316]" />
              </div>
              <div className="leading-tight">
                <span className="font-heading font-extrabold text-lg tracking-tight text-[#0f1f38] block">
                  {BRAND.shortName}
                  <span className="text-[#f97316]">.</span>
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-[#64748b] block -mt-0.5">
                  Logistics &amp; Movers
                </span>
              </div>
            </>
          )}
        </a>

        {/* Center Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#334155]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-1 hover:text-[#1b3b6f] transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#f97316] after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA + Saved Quotes + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSavedQuotes}
            title="My Saved Quotes"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#e2e8f0] text-xs font-semibold text-[#334155] hover:border-[#1b3b6f] hover:text-[#1b3b6f] transition-colors cursor-pointer"
          >
            <History className="w-4 h-4 text-[#1b3b6f]" />
            <span className="hidden sm:inline">My Quotes</span>
            {savedQuotesCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#1b3b6f] text-white text-[10px] tabular-nums">
                {savedQuotesCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={onGetQuote}
            className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm px-4 py-2.5 rounded-md transition-colors shadow-xs cursor-pointer whitespace-nowrap"
          >
            Get Free Quote
          </button>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md border border-[#e2e8f0] text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#e2e8f0] bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-[#334155] hover:bg-[#f8fafc] hover:text-[#1b3b6f]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
