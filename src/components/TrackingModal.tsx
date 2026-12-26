import { CheckCircle2, Circle, Loader2, MapPin, Search, Truck, X } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_TRACKING_RECORDS, type TrackingRecord } from '../data/logisticsData';
import { fetchShipmentByLr } from '../lib/supabase';

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TrackingModal({ isOpen, onClose }: TrackingModalProps) {
  const [lrInput, setLrInput] = useState('LR-2026-8841');
  const [result, setResult] = useState<TrackingRecord | null>(
    SAMPLE_TRACKING_RECORDS['LR-2026-8841']
  );
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const lookup = async (code: string) => {
    setLoading(true);
    setNotFound(false);
    const record = await fetchShipmentByLr(code);
    setResult(record);
    setNotFound(!record);
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void lookup(lrInput);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1f38]/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracking-modal-title"
    >
      <div className="bg-white border border-[#e2e8f0] rounded-[10px] w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="bg-[#0f1f38] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-5 h-5 text-[#f97316]" />
            <h3 id="tracking-modal-title" className="font-heading font-bold text-base">
              Track Your Shipment (LR / Consignment)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={lrInput}
              onChange={(e) => setLrInput(e.target.value)}
              placeholder="Enter LR No. (e.g. LR-2026-8841)"
              className="flex-1 px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md uppercase tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-60 text-white font-bold text-sm px-4 py-2.5 rounded-md transition-colors cursor-pointer"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span>Track</span>
            </button>
          </form>

          {/* Sample LR Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#64748b]">Try demo LR:</span>
            {Object.keys(SAMPLE_TRACKING_RECORDS).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setLrInput(code);
                  lookup(code);
                }}
                className="px-2.5 py-1 rounded-full bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#1b3b6f] text-[#1b3b6f] font-semibold tabular-nums cursor-pointer"
              >
                {code}
              </button>
            ))}
          </div>

          {notFound && (
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
              No consignment found for <strong>{lrInput}</strong>. Try{' '}
              <span className="font-mono">LR-2026-8841</span> or{' '}
              <span className="font-mono">LR-2026-9102</span> for the live demo.
            </div>
          )}

          {result && (
            <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#e2e8f0]">
                <div>
                  <div className="text-xs font-semibold text-[#1b3b6f] tabular-nums">
                    {result.lrNumber}
                  </div>
                  <div className="font-heading font-bold text-sm text-[#0f1f38]">
                    {result.route}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start">
                  <Truck className="w-3.5 h-3.5" />
                  {result.eta}
                </span>
              </div>

              <div className="text-xs text-[#64748b] tabular-nums">
                Vehicle: <strong className="text-[#334155]">{result.vehicle}</strong>
              </div>

              {/* Status Timeline */}
              <ol className="space-y-3.5 pt-1">
                {result.events.map((ev, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    {ev.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#25d366] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#94a3b8] shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-xs font-semibold ${
                          ev.completed ? 'text-[#0f1f38]' : 'text-[#64748b]'
                        }`}
                      >
                        {ev.status}
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748b] mt-0.5">
                        <span>{ev.location}</span>
                        <span className="tabular-nums">{ev.timestamp}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
