import { PROCESS_STEPS } from '../data/logisticsData';

export function ProcessSteps() {
  return (
    <section className="py-14 sm:py-18 bg-[#f8fafc] border-t border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1b3b6f] bg-[#1b3b6f]/10 px-3 py-1 rounded-full mb-3">
            How It Works
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f1f38] tracking-tight">
            Simple 4-Step Shifting Process
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748b]">
            Zero guesswork from initial video survey to final carton unpacking.
          </p>
        </div>

        <div className="relative">
          {/* Desktop dashed connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-16 right-16 border-t-2 border-dashed border-[#cbd5e1]"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#e2e8f0] rounded-[10px] p-6 relative shadow-[0_2px_10px_rgba(15,31,56,0.04)] hover:border-[#1b3b6f]/40 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0f1f38] text-[#f97316] font-heading font-extrabold text-base mb-4 tabular-nums ring-4 ring-white">
                  {item.step}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0f1f38] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
