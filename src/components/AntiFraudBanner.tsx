import { Building2, FileCheck2, PhoneCall, ShieldAlert, Star } from 'lucide-react';
import { BRAND } from '../config/brand';

export function AntiFraudBanner() {
  return (
    <section className="py-14 sm:py-16 bg-[#0f1f38] bg-freight-grid text-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#f97316] bg-[#f97316]/15 border border-[#f97316]/30 px-3 py-1 rounded-full mb-3">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Verify Before You Book</span>
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Anti-Fraud &amp; Authenticity Guarantee
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#f8fafc]/80 leading-relaxed">
              Protect yourself from unverified brokers and last-minute price hikes. Every {BRAND.shortName} booking is backed by verifiable corporate credentials and direct operations accountability.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/15 rounded-[10px] px-5 py-3.5 self-start lg:self-auto shrink-0">
            <div className="flex items-center gap-1 text-[#f97316]">
              <Star className="w-5 h-5 fill-[#f97316]" />
              <span className="font-heading font-extrabold text-2xl text-white tabular-nums">
                {BRAND.googleRating}
              </span>
            </div>
            <div className="border-l border-white/20 pl-3 text-xs">
              <div className="font-semibold text-white">Verified Google Reviews</div>
              <div className="text-[#f8fafc]/70 tabular-nums">
                {BRAND.reviewCount} Completed Moves
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white/5 border border-white/10 rounded-[10px] p-5">
            <div className="flex items-center gap-2.5 text-[#f97316] font-heading font-bold text-sm mb-2">
              <FileCheck2 className="w-5 h-5" />
              <span>Official GSTIN Registration</span>
            </div>
            <p className="text-xs text-[#f8fafc]/75 mb-2">
              Verify our GST status on the government portal before paying any advance:
            </p>
            <div className="font-mono text-sm font-semibold text-white bg-[#0f1f38] border border-white/15 rounded-md px-3 py-2 inline-block tabular-nums">
              GSTIN: {BRAND.gstin}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[10px] p-5">
            <div className="flex items-center gap-2.5 text-[#f97316] font-heading font-bold text-sm mb-2">
              <Building2 className="w-5 h-5" />
              <span>Registered Office &amp; Warehouse</span>
            </div>
            <p className="text-xs text-[#f8fafc]/80 leading-relaxed mb-1.5">
              <strong className="text-white">HQ:</strong> {BRAND.officeAddress}
            </p>
            <p className="text-xs text-[#f8fafc]/70 leading-relaxed">
              <strong className="text-white">Hub:</strong> {BRAND.warehouseAddress}
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[10px] p-5">
            <div className="flex items-center gap-2.5 text-[#f97316] font-heading font-bold text-sm mb-2">
              <PhoneCall className="w-5 h-5" />
              <span>Direct Operations Manager</span>
            </div>
            <p className="text-xs text-[#f8fafc]/75 mb-2">
              Escalations or fleet verification? Speak directly with our operations desk:
            </p>
            <div className="text-sm font-semibold text-white">
              {BRAND.managerName}
            </div>
            <a
              href={`tel:${BRAND.managerPhone.replace(/\s+/g, '')}`}
              className="text-sm font-semibold text-[#25d366] hover:underline tabular-nums mt-0.5 inline-block"
            >
              {BRAND.managerPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
