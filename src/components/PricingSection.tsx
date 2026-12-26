import { Info, Video } from 'lucide-react';
import { PRICING_TABLE } from '../data/logisticsData';

interface PricingSectionProps {
  onOpenVideoSurvey: () => void;
}

export function PricingSection({ onOpenVideoSurvey }: PricingSectionProps) {
  return (
    <section id="pricing" className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1b3b6f] bg-[#1b3b6f]/10 px-3 py-1 rounded-full mb-3">
              Transparent Pricing
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f1f38] tracking-tight">
              Indicative Shifting Cost Guide
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748b]">
              Compare approximate home relocation ranges upfront—including standard 5-layer packing, loading, transport, and unloading.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenVideoSurvey}
            className="inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-[#0f1f38] font-bold text-sm px-5 py-3 rounded-md transition-colors shadow-xs cursor-pointer self-start lg:self-auto"
          >
            <Video className="w-4 h-4" />
            <span>Book Free WhatsApp Video Survey</span>
          </button>
        </div>

        {/* Responsive Pricing Table */}
        <div className="bg-white border border-[#e2e8f0] rounded-[10px] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#0f1f38] text-[#f8fafc] text-xs uppercase tracking-wider">
                  <th className="py-4 px-5 font-semibold">Home Size</th>
                  <th className="py-4 px-5 font-semibold">Local (Within City)</th>
                  <th className="py-4 px-5 font-semibold">Up to 300 km</th>
                  <th className="py-4 px-5 font-semibold">300 – 1,000 km</th>
                  <th className="py-4 px-5 font-semibold">1,000+ km (Pan India)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0] text-sm">
                {PRICING_TABLE.map((row) => {
                  const isPopular = row.homeSize === '2 BHK';
                  return (
                    <tr
                      key={row.homeSize}
                      className={`transition-colors ${
                        isPopular
                          ? 'bg-[#1b3b6f]/[0.04] hover:bg-[#1b3b6f]/[0.07]'
                          : 'hover:bg-[#f8fafc]'
                      }`}
                    >
                      <td className="py-4 px-5 font-heading font-bold text-[#0f1f38]">
                        <div className="flex items-center gap-2">
                          <span>{row.homeSize}</span>
                          {isPopular && (
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#f97316]/15 text-[#ea580c]">
                              Popular
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-5 font-medium text-[#334155] tabular-nums">
                        {row.local}
                      </td>
                      <td className="py-4 px-5 font-medium text-[#334155] tabular-nums">
                        {row.upTo300}
                      </td>
                      <td className="py-4 px-5 font-medium text-[#334155] tabular-nums">
                        {row.km300to1000}
                      </td>
                      <td className="py-4 px-5 font-semibold text-[#1b3b6f] tabular-nums">
                        {row.above1000}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="bg-[#f8fafc] border-t border-[#e2e8f0] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#334155]">
              <Info className="w-4 h-4 text-[#f97316] shrink-0" />
              <span>
                <strong>Note:</strong> Final written quote shared after a quick free survey—no hidden charges.
              </span>
            </p>
            <span className="text-xs font-medium text-[#64748b]">
              *Rates exclude GST (5% / 12%) &amp; optional transit insurance.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
