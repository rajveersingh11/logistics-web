import { Calendar, CheckCircle2, Clock, MessageCircle, Video, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { submitQuoteLead } from '../lib/supabase';

interface VideoSurveyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  '10:00 AM – 10:30 AM',
  '11:30 AM – 12:00 PM',
  '02:00 PM – 02:30 PM',
  '04:00 PM – 04:30 PM',
  '06:00 PM – 06:30 PM',
  '07:30 PM – 08:00 PM',
];

export function VideoSurveyModal({ isOpen, onClose }: VideoSurveyModalProps) {
  const [city, setCity] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  if (!isOpen) return null;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleaned = mobile.replace(/\D/g, '');
    if (!city.trim()) {
      setError('Please enter your pickup city/locality.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setError('Please enter a valid 10-digit WhatsApp mobile number.');
      return;
    }
    void submitQuoteLead({
      contact_name: 'Video Survey Request',
      company_name: 'Individual / Household',
      phone_whatsapp: `+91${cleaned}`,
      origin_hub: city.trim(),
      destination_hub: 'TBD on Video Call',
      vehicle_type: 'Video Survey',
      request_type: 'VIDEO_SURVEY',
      notes: `Date: ${date || 'Earliest'} | Slot: ${slot}`,
    });
    setBooked(true);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.shortName}, I booked a Free WhatsApp Video Survey:\nCity: ${city}\nDate: ${date || 'Today / Earliest'}\nSlot: ${slot}\nWhatsApp No: +91 ${mobile.replace(/\D/g, '')}`
  );

  const handleResetAndClose = () => {
    setBooked(false);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1f38]/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-survey-title"
    >
      <div className="bg-white border border-[#e2e8f0] rounded-[10px] w-full max-w-md shadow-2xl overflow-hidden">
        <div className="bg-[#0f1f38] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Video className="w-5 h-5 text-[#25d366]" />
            <h3 id="video-survey-title" className="font-heading font-bold text-base">
              Book Free WhatsApp Video Survey
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {booked ? (
            <div className="space-y-4 text-center py-2">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7 text-[#25d366]" />
              </div>
              <h4 className="font-heading font-extrabold text-lg text-[#0f1f38]">
                Video Survey Slot Reserved!
              </h4>
              <p className="text-sm text-[#64748b] leading-relaxed">
                Our surveyor will video call you on{' '}
                <strong className="text-[#0f1f38] tabular-nums">
                  +91 {mobile.replace(/\D/g, '')}
                </strong>{' '}
                during <strong className="text-[#1b3b6f] tabular-nums">{slot}</strong>{' '}
                ({date || 'Next Available Day'}).
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-[#0f1f38] font-bold text-sm py-3 px-4 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Slot on WhatsApp Now</span>
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full text-xs font-semibold text-[#64748b] hover:text-[#0f1f38] py-1.5 cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="space-y-4" noValidate>
              <p className="text-xs text-[#64748b]">
                Walk our surveyor through your rooms in 10 minutes on WhatsApp video and get a 100% fixed written quote.
              </p>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  Pickup City / Locality *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Indirapuram, Ghaziabad"
                  className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#1b3b6f]" />
                    Preferred Date
                  </span>
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#1b3b6f]" />
                    Select 30-Min Video Slot
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`py-2 px-2.5 text-xs font-semibold rounded-md border tabular-nums transition-colors cursor-pointer ${
                        slot === s
                          ? 'bg-[#1b3b6f] text-white border-[#1b3b6f]'
                          : 'bg-[#f8fafc] text-[#334155] border-[#e2e8f0] hover:border-[#1b3b6f]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  WhatsApp Mobile Number *
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 text-sm font-medium text-[#64748b] bg-[#f8fafc] border border-r-0 border-[#e2e8f0] rounded-l-md tabular-nums">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit WhatsApp number"
                    className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-r-md tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1b3b6f]/30 focus:border-[#1b3b6f]"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm py-3 px-4 rounded-md transition-colors cursor-pointer"
              >
                Confirm 30-Min Video Survey
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
