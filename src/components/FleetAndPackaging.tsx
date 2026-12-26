import { Box, CheckCircle2, Layers, Ruler, Truck, Weight } from 'lucide-react';
import { useState } from 'react';
import { FLEET_TRUCKS, PACKAGING_LAYERS } from '../data/logisticsData';

export function FleetAndPackaging() {
  const [activeTab, setActiveTab] = useState<'fleet' | 'packaging'>('fleet');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="fleet" className="py-14 sm:py-18 bg-white border-y border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1b3b6f] bg-[#1b3b6f]/10 px-3 py-1 rounded-full mb-3">
              Equipment &amp; Protection
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f1f38] tracking-tight">
              GPS-Tracked Container Fleet &amp; 5-Layer Packaging
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748b]">
              Inspect our verified vehicle dimensions and multi-layer cushioning standards before you book.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div className="inline-flex p-1 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('fleet')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'fleet'
                  ? 'bg-[#1b3b6f] text-white shadow-xs'
                  : 'text-[#334155] hover:text-[#0f1f38]'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>Our Fleet</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('packaging')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'packaging'
                  ? 'bg-[#1b3b6f] text-white shadow-xs'
                  : 'text-[#334155] hover:text-[#0f1f38]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>5-Layer Packaging</span>
            </button>
          </div>
        </div>

        {activeTab === 'fleet' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FLEET_TRUCKS.map((truck) => (
              <div
                key={truck.id}
                className="group bg-[#f8fafc] border border-[#e2e8f0] rounded-[10px] overflow-hidden flex flex-col justify-between shadow-[0_2px_10px_rgba(15,31,56,0.03)] hover:shadow-[0_10px_22px_rgba(15,31,56,0.08)] hover:border-[#1b3b6f]/40 transition-all duration-200"
              >
                <div>
                  {/* Optional Fleet Photo Slot (/images/fleet-*.png) */}
                  <div className="aspect-[16/10] bg-white border-b border-[#e2e8f0] relative flex items-center justify-center overflow-hidden">
                    {!failedImages[truck.id] ? (
                      <img
                        src={truck.imageSrc}
                        alt={truck.name}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [truck.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="text-center px-4">
                        <Truck className="w-8 h-8 text-[#1b3b6f]/40 mx-auto mb-1.5" />
                        <span className="text-[11px] font-medium text-[#64748b] block">
                          Photo slot:{' '}
                          <code className="font-mono text-[#1b3b6f]">
                            public{truck.imageSrc}
                          </code>
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 pb-0">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#1b3b6f] text-white">
                      {truck.bodyType}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      GPS Enabled
                    </span>
                  </div>

                  <h3 className="font-heading text-base font-bold text-[#0f1f38] mb-4">
                    {truck.name}
                  </h3>

                  <dl className="space-y-2.5 text-sm border-y border-[#e2e8f0] py-3.5 mb-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="flex items-center gap-1.5 text-[#64748b]">
                        <Ruler className="w-3.5 h-3.5 text-[#1b3b6f]" />
                        <span>Dimensions</span>
                      </dt>
                      <dd className="font-semibold text-[#0f1f38] tabular-nums">
                        {truck.dimensions}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="flex items-center gap-1.5 text-[#64748b]">
                        <Weight className="w-3.5 h-3.5 text-[#1b3b6f]" />
                        <span>Payload</span>
                      </dt>
                      <dd className="font-semibold text-[#0f1f38] tabular-nums">
                        {truck.payload}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="flex items-center gap-1.5 text-[#64748b]">
                        <Box className="w-3.5 h-3.5 text-[#1b3b6f]" />
                        <span>Volume</span>
                      </dt>
                      <dd className="font-semibold text-[#0f1f38] tabular-nums">
                        {truck.idealVolume}
                      </dd>
                    </div>
                  </dl>
                </div>
                </div>

                <p className="text-xs text-[#64748b] leading-relaxed p-5 pt-0">
                  <strong className="text-[#334155]">Best for:</strong> {truck.bestFor}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative">
            {/* Desktop connecting line across layers */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-9 left-10 right-10 h-0.5 bg-[#e2e8f0]"
            />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
              {PACKAGING_LAYERS.map((item) => (
                <div
                  key={item.layer}
                  className="bg-[#f8fafc] border border-[#e2e8f0] rounded-[10px] p-5 relative shadow-[0_2px_8px_rgba(15,31,56,0.03)] hover:border-[#1b3b6f]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1b3b6f] text-white font-heading font-bold text-sm tabular-nums ring-4 ring-[#f8fafc]">
                      {item.layer}
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-[#25d366]" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0f1f38] mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#1b3b6f] mb-2">
                    {item.material}
                  </p>
                  <p className="text-xs text-[#64748b] leading-relaxed">
                    {item.purpose}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
