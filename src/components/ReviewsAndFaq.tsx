import { ChevronDown, Star } from 'lucide-react';
import { useState } from 'react';
import { CUSTOMER_REVIEWS, FAQ_ITEMS } from '../data/logisticsData';

export function ReviewsAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-14 sm:py-18 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Customer Reviews */}
        <div>
          <div className="max-w-2xl mb-8">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1b3b6f] bg-[#1b3b6f]/10 px-3 py-1 rounded-full mb-3">
              Verified Customer Stories
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f1f38] tracking-tight">
              Trusted by Families &amp; B2B Supply Chains
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CUSTOMER_REVIEWS.map((review) => {
              const initials = review.name
                .split(' ')
                .slice(0, 2)
                .map((n) => n[0])
                .join('')
                .toUpperCase();
              return (
                <div
                  key={review.id}
                  className="bg-white border border-[#e2e8f0] rounded-[10px] p-5 flex flex-col justify-between shadow-[0_2px_10px_rgba(15,31,56,0.04)] hover:shadow-[0_10px_22px_rgba(15,31,56,0.07)] transition-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#1b3b6f]/10 text-[#1b3b6f]">
                        {review.routeTag}
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5 mb-2.5">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#f97316] text-[#f97316]"
                        />
                      ))}
                    </div>

                    <p className="text-sm text-[#334155] leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#e2e8f0] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-[#0f1f38] text-white font-heading font-bold text-[11px] inline-flex items-center justify-center">
                        {initials}
                      </span>
                      <span className="font-semibold text-[#0f1f38]">
                        {review.name}
                      </span>
                    </div>
                    <span className="text-[#64748b] tabular-nums">
                      {review.verifiedDate}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1b3b6f] bg-[#1b3b6f]/10 px-3 py-1 rounded-full mb-3">
              Common Questions
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f1f38] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`bg-white border border-[#e2e8f0] rounded-[10px] overflow-hidden transition-all ${
                    isOpen ? 'border-l-4 border-l-[#1b3b6f] shadow-xs' : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#f8fafc] transition-colors cursor-pointer"
                  >
                    <span className="font-heading font-bold text-sm sm:text-base text-[#0f1f38]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#64748b] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1b3b6f]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-[#64748b] leading-relaxed border-t border-[#e2e8f0]/60">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
