import { MessageCircle, Printer, ShieldCheck, X } from 'lucide-react';
import { assetUrl, BRAND, buildWhatsAppUrl } from '../config/brand';
import { formatINR, type SavedQuoteRecord } from '../utils/quoteCalculator';

interface WrittenQuoteModalProps {
  record: SavedQuoteRecord | null;
  onClose: () => void;
}

export function WrittenQuoteModal({ record, onClose }: WrittenQuoteModalProps) {
  if (!record) return null;

  const { breakdown } = record;
  const createdDate = new Date(record.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.shortName}, confirming Written Quote #${record.id}:\nRoute: ${record.fromCity} → ${record.toCity}\nTruck: ${record.recommendedTruck}\nItems: ${breakdown.totalItems} (${breakdown.totalCft} CFT)\nTotal Estimate: ${formatINR(breakdown.totalEstimate)}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1f38]/75 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="written-quote-title"
    >
      <div className="bg-white border border-[#e2e8f0] rounded-[10px] w-full max-w-2xl shadow-2xl overflow-hidden my-auto print:shadow-none print:border-0">
        {/* Modal Header (Hidden on Print) */}
        <div className="bg-[#0f1f38] text-white px-5 py-3.5 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#25d366]" />
            <h3 id="written-quote-title" className="font-heading font-bold text-sm sm:text-base">
              Written Quote Summary • #{record.id}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote sheet"
            className="text-white/75 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Document Body */}
        <div className="p-5 sm:p-7 space-y-5 text-[#334155] max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible">
          {/* Letterhead */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
            <div>
              <img
                src={assetUrl('images/logo.png')}
                alt={BRAND.name}
                className="h-9 w-auto object-contain mb-1.5"
              />
              <p className="text-xs text-[#64748b]">{BRAND.officeAddress}</p>
              <p className="text-xs font-mono text-[#0f1f38] mt-0.5 tabular-nums">
                GSTIN: {BRAND.gstin} • Helpline: {BRAND.phoneDisplay}
              </p>
            </div>
            <div className="sm:text-right text-xs space-y-1">
              <div className="font-heading font-extrabold text-base text-[#1b3b6f] tabular-nums">
                QUOTE #{record.id}
              </div>
              <div className="text-[#64748b] tabular-nums">Date: {createdDate}</div>
              <div className="text-emerald-700 font-semibold">
                Valid for 7 Days
              </div>
            </div>
          </div>

          {/* Route & Vehicle Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-3.5 text-xs">
            <div>
              <span className="text-[#64748b] block">Route</span>
              <strong className="text-[#0f1f38]">
                {record.fromCity} → {record.toCity}
              </strong>
            </div>
            <div>
              <span className="text-[#64748b] block">Distance</span>
              <strong className="text-[#0f1f38] tabular-nums">
                ~{record.distanceKm} km
              </strong>
            </div>
            <div>
              <span className="text-[#64748b] block">Vehicle</span>
              <strong className="text-[#0f1f38]">{record.recommendedTruck}</strong>
            </div>
            <div>
              <span className="text-[#64748b] block">Volume</span>
              <strong className="text-[#0f1f38] tabular-nums">
                {breakdown.totalCft} CFT ({breakdown.totalItems} items)
              </strong>
            </div>
          </div>

          {/* Selected Items */}
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-[#64748b] mb-2">
              Itemized Inventory
            </h4>
            <div className="border border-[#e2e8f0] rounded-lg overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#f8fafc] border-b border-[#e2e8f0] text-[#64748b]">
                  <tr>
                    <th className="py-2 px-3">Item</th>
                    <th className="py-2 px-3 text-right">Qty</th>
                    <th className="py-2 px-3 text-right">Volume</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {breakdown.itemsList.map((line) => (
                    <tr key={line.id}>
                      <td className="py-2 px-3 font-medium text-[#0f1f38]">
                        {line.name}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums">
                        {line.qty}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-[#64748b]">
                        {line.cftTotal} CFT
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span>5-Layer Packing &amp; Fragile Crating</span>
              <span className="font-semibold tabular-nums">
                {formatINR(breakdown.packingCost)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Container Transport</span>
              <span className="font-semibold tabular-nums">
                {formatINR(breakdown.transportCost)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Loading, Unloading &amp; Floor Access</span>
              <span className="font-semibold tabular-nums">
                {formatINR(breakdown.labourFloorCost)}
              </span>
            </div>
            {record.includeInsurance && (
              <div className="flex justify-between">
                <span>
                  All-Risk Transit Insurance (Declared:{' '}
                  {formatINR(record.declaredValue)})
                </span>
                <span className="font-semibold tabular-nums">
                  {formatINR(breakdown.insuranceCost)}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span className="font-semibold tabular-nums">
                {formatINR(breakdown.gstAmount)}
              </span>
            </div>
            <div className="pt-2 border-t border-[#e2e8f0] flex justify-between items-baseline text-sm">
              <strong className="text-[#0f1f38]">Total Indicative Quote</strong>
              <strong className="font-heading text-xl text-[#1b3b6f] tabular-nums">
                {formatINR(breakdown.totalEstimate)}
              </strong>
            </div>
          </div>

          {/* Actions (Hidden on Print) */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-1 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1b3b6f] hover:bg-[#0f1f38] text-white font-bold text-sm py-3 px-4 rounded-md transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-[#0f1f38] font-bold text-sm py-3 px-4 rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
