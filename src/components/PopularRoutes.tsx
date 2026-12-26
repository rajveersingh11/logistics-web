import { ArrowLeftRight, Clock } from 'lucide-react';
import { POPULAR_ROUTES, type RouteCorridor } from '../data/logisticsData';

interface PopularRoutesProps {
  onSelectRoute: (route: RouteCorridor) => void;
}

export function PopularRoutes({ onSelectRoute }: PopularRoutesProps) {
  return (
    <section id="routes" className="py-14 sm:py-18 bg-white border-t border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-9">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1b3b6f] bg-[#1b3b6f]/10 px-3 py-1 rounded-full mb-3">
            Express Intercity Corridors
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f1f38] tracking-tight">
            Popular Shifting &amp; Freight Routes
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748b]">
            Daily scheduled container departures between Delhi NCR / Noida and major Indian metros. Click any corridor to pre-fill your quote.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POPULAR_ROUTES.map((route) => (
            <button
              key={`${route.from}-${route.to}`}
              type="button"
              onClick={() => onSelectRoute(route)}
              className="text-left bg-[#f8fafc] hover:bg-white border border-[#e2e8f0] hover:border-[#1b3b6f] rounded-[10px] p-4 shadow-[0_2px_8px_rgba(15,31,56,0.03)] hover:shadow-[0_10px_20px_rgba(15,31,56,0.07)] hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-medium text-[#64748b]">
                  {route.from}
                </span>
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#f97316] shrink-0 group-hover:scale-110 transition-transform" />
              </div>

              <div className="font-heading font-bold text-base text-[#0f1f38] group-hover:text-[#1b3b6f] transition-colors mb-1">
                {route.to}
              </div>
              <div className="text-[11px] font-medium text-emerald-700 mb-3">
                • Daily Departure
              </div>

              <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#e2e8f0]">
                <span className="inline-flex items-center gap-1 text-[#64748b] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#1b3b6f]" />
                  {route.transitTime}
                </span>
                <span className="font-semibold text-[#0f1f38] tabular-nums">
                  From {route.startingRate}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
