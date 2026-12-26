import { FileText, History, Trash2, X } from 'lucide-react';
import { formatINR, type SavedQuoteRecord } from '../utils/quoteCalculator';

interface RecentQuotesDrawerProps {
  isOpen: boolean;
  quotes: SavedQuoteRecord[];
  onClose: () => void;
  onOpenQuote: (record: SavedQuoteRecord) => void;
  onDeleteQuote: (id: string) => void;
}

export function RecentQuotesDrawer({
  isOpen,
  quotes,
  onClose,
  onOpenQuote,
  onDeleteQuote,
}: RecentQuotesDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0f1f38]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="My Saved Quotes"
    >
      <div className="bg-white w-full max-w-md h-full shadow-2xl border-l border-[#e2e8f0] flex flex-col">
        <div className="bg-[#0f1f38] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-[#f97316]" />
            <h3 className="font-heading font-bold text-base">
              My Saved Quotes ({quotes.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved quotes"
            className="text-white/75 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f8fafc]">
          {quotes.length === 0 ? (
            <div className="text-center py-12 px-4">
              <FileText className="w-10 h-10 text-[#94a3b8] mx-auto mb-3" />
              <p className="font-heading font-bold text-sm text-[#0f1f38]">
                No saved quotes yet
              </p>
              <p className="text-xs text-[#64748b] mt-1">
                Use the Room-by-Room Calculator and click &ldquo;Lock &amp; Print Written Quote&rdquo; to save estimates here.
              </p>
            </div>
          ) : (
            quotes.map((q) => (
              <div
                key={q.id}
                className="bg-white border border-[#e2e8f0] rounded-[10px] p-4 space-y-2.5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold text-[#1b3b6f] tabular-nums">
                      #{q.id}
                    </span>
                    <h4 className="font-heading font-bold text-sm text-[#0f1f38]">
                      {q.fromCity} → {q.toCity}
                    </h4>
                    <p className="text-xs text-[#64748b] tabular-nums">
                      {q.recommendedTruck} • {q.breakdown.totalItems} items ({q.breakdown.totalCft} CFT)
                    </p>
                  </div>
                  <span className="font-heading font-extrabold text-base text-[#f97316] tabular-nums">
                    {formatINR(q.breakdown.totalEstimate)}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#e2e8f0]">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(q)}
                    className="text-xs font-semibold text-[#1b3b6f] hover:underline cursor-pointer"
                  >
                    View / Print Quote →
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteQuote(q.id)}
                    aria-label={`Delete quote ${q.id}`}
                    className="text-[#64748b] hover:text-red-600 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
