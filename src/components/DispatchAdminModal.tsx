import {
  CheckCircle2,
  Lock,
  LogOut,
  MapPin,
  Plus,
  RefreshCw,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TrackingRecord } from '../data/logisticsData';
import {
  fetchAllLeads,
  fetchAllShipments,
  supabase,
  updateLeadStatus,
  upsertShipmentTracking,
  type QuoteLeadRow,
} from '../lib/supabase';

interface DispatchAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LEAD_STATUSES = ['NEW', 'CONTACTED', 'QUOTED', 'BOOKED', 'CLOSED'];

export function DispatchAdminModal({ isOpen, onClose }: DispatchAdminModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authedEmail, setAuthedEmail] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<'leads' | 'tracking'>('leads');
  const [leads, setLeads] = useState<QuoteLeadRow[]>([]);
  const [shipments, setShipments] = useState<TrackingRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // New / Edit Shipment form
  const [lrNumber, setLrNumber] = useState('');
  const [route, setRoute] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [eta, setEta] = useState('');
  const [currentStatus, setCurrentStatus] = useState('');
  const [checkpointLocation, setCheckpointLocation] = useState('');
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !supabase) return;
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user?.email) {
        setAuthedEmail(data.session.user.email);
      }
    });
  }, [isOpen]);

  const loadDashboardData = async () => {
    setLoadingData(true);
    const [l, s] = await Promise.all([fetchAllLeads(), fetchAllShipments()]);
    setLeads(l);
    setShipments(s);
    setLoadingData(false);
  };

  useEffect(() => {
    if (isOpen && authedEmail) {
      void loadDashboardData();
    }
  }, [isOpen, authedEmail]);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setAuthError('Supabase client is not configured.');
      return;
    }
    setAuthLoading(true);
    setAuthError(null);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setAuthLoading(false);
    if (error || !data.user) {
      setAuthError(error?.message ?? 'Invalid credentials');
      return;
    }
    setAuthedEmail(data.user.email ?? 'Dispatcher');
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setAuthedEmail(null);
    setLeads([]);
  };

  const handleLeadStatusChange = async (id: string, status: string) => {
    const ok = await updateLeadStatus(id, status);
    if (ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      );
    }
  };

  const handleSaveShipment = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveMessage(null);
    const code = lrNumber.trim().toUpperCase();
    if (!code || !route.trim() || !currentStatus.trim()) {
      setSaveMessage('Please fill LR Number, Route, and Current Status.');
      return;
    }
    const existing = shipments.find((s) => s.lrNumber === code);
    const nowLabel = new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
    const nextEvents = [
      ...(existing?.events ?? []),
      {
        status: currentStatus.trim(),
        location: checkpointLocation.trim() || 'Highway Checkpoint',
        timestamp: nowLabel,
        completed: true,
      },
    ];
    const ok = await upsertShipmentTracking({
      lrNumber: code,
      route: route.trim(),
      vehicle: vehicle.trim() || 'Closed Container',
      eta: eta.trim() || 'In Transit',
      currentStatus: currentStatus.trim(),
      events: nextEvents,
    });
    if (ok) {
      setSaveMessage(`Saved ${code} to Supabase!`);
      setCheckpointLocation('');
      await loadDashboardData();
    } else {
      setSaveMessage('Failed to update shipment. Check RLS/auth.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1f38]/75 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dispatch-admin-title"
    >
      <div className="bg-white border border-[#e2e8f0] rounded-[10px] w-full max-w-4xl shadow-2xl overflow-hidden my-auto">
        <div className="bg-[#0f1f38] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#f97316]" />
            <h3 id="dispatch-admin-title" className="font-heading font-bold text-base">
              Gatiway Dispatch Admin Console
            </h3>
          </div>
          <div className="flex items-center gap-3">
            {authedEmail && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 text-xs text-white/80 hover:text-white cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin console"
              className="text-white/75 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {!authedEmail ? (
          <form onSubmit={handleLogin} className="p-6 sm:p-8 max-w-md mx-auto space-y-4">
            <div className="text-center space-y-1">
              <div className="w-11 h-11 rounded-full bg-[#1b3b6f]/10 flex items-center justify-center mx-auto mb-2">
                <Lock className="w-5 h-5 text-[#1b3b6f]" />
              </div>
              <h4 className="font-heading font-bold text-lg text-[#0f1f38]">
                Dispatcher Sign In
              </h4>
              <p className="text-xs text-[#64748b]">
                Sign in with your Supabase Auth email &amp; password to view incoming leads and update live LR tracking.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ops@gatiway.in"
                className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2.5 text-sm border border-[#e2e8f0] rounded-md"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm py-3 rounded-md transition-colors cursor-pointer"
            >
              {authLoading ? 'Signing In...' : 'Sign In to Dispatch Console'}
            </button>
          </form>
        ) : (
          <div className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e8f0] pb-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTab('leads')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold cursor-pointer ${
                    tab === 'leads'
                      ? 'bg-[#1b3b6f] text-white'
                      : 'bg-[#f8fafc] text-[#334155] border border-[#e2e8f0]'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Incoming Leads ({leads.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('tracking')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold cursor-pointer ${
                    tab === 'tracking'
                      ? 'bg-[#1b3b6f] text-white'
                      : 'bg-[#f8fafc] text-[#334155] border border-[#e2e8f0]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Live LR Tracking ({shipments.length})</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => void loadDashboardData()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b3b6f] hover:underline cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </button>
            </div>

            {tab === 'leads' ? (
              leads.length === 0 ? (
                <p className="text-sm text-[#64748b] text-center py-8">
                  No quote leads recorded yet. Submit a quote on the landing page to test!
                </p>
              ) : (
                <div className="space-y-2.5">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-heading font-bold text-sm text-[#0f1f38]">
                            {lead.origin_hub} → {lead.destination_hub}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#1b3b6f]/10 text-[#1b3b6f] font-semibold text-[10px]">
                            {lead.request_type}
                          </span>
                        </div>
                        <div className="text-[#334155] tabular-nums">
                          <strong>{lead.phone_whatsapp}</strong> • {lead.vehicle_type}
                          {lead.notes ? ` • ${lead.notes}` : ''}
                        </div>
                      </div>

                      <select
                        value={lead.status}
                        onChange={(e) =>
                          void handleLeadStatusChange(lead.id, e.target.value)
                        }
                        className="px-2.5 py-1.5 rounded-md border border-[#e2e8f0] bg-white font-semibold text-xs text-[#0f1f38]"
                      >
                        {LEAD_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <form
                  onSubmit={handleSaveShipment}
                  className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 space-y-3"
                >
                  <h4 className="font-heading font-bold text-sm text-[#0f1f38] flex items-center gap-1.5">
                    <Plus className="w-4 h-4 text-[#f97316]" />
                    <span>Add / Update LR Checkpoint</span>
                  </h4>
                  <input
                    type="text"
                    placeholder="LR Number (e.g. LR-2026-8841)"
                    value={lrNumber}
                    onChange={(e) => setLrNumber(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#e2e8f0] rounded-md bg-white uppercase tabular-nums"
                  />
                  <input
                    type="text"
                    placeholder="Route (e.g. Noida → Bengaluru)"
                    value={route}
                    onChange={(e) => setRoute(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#e2e8f0] rounded-md bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Vehicle (e.g. 17ft • HR-55-AN-4821)"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#e2e8f0] rounded-md bg-white"
                  />
                  <input
                    type="text"
                    placeholder="ETA (e.g. Arriving Tomorrow 11 AM)"
                    value={eta}
                    onChange={(e) => setEta(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#e2e8f0] rounded-md bg-white"
                  />
                  <input
                    type="text"
                    placeholder="New Checkpoint Status"
                    value={currentStatus}
                    onChange={(e) => setCurrentStatus(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#e2e8f0] rounded-md bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Checkpoint City / Toll Plaza"
                    value={checkpointLocation}
                    onChange={(e) => setCheckpointLocation(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#e2e8f0] rounded-md bg-white"
                  />
                  {saveMessage && (
                    <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {saveMessage}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-xs py-2.5 rounded-md cursor-pointer"
                  >
                    Save LR Checkpoint
                  </button>
                </form>

                <div className="space-y-2.5">
                  <h4 className="font-heading font-bold text-sm text-[#0f1f38]">
                    Active Consignments (click to edit)
                  </h4>
                  {shipments.map((s) => (
                    <button
                      key={s.lrNumber}
                      type="button"
                      onClick={() => {
                        setLrNumber(s.lrNumber);
                        setRoute(s.route);
                        setVehicle(s.vehicle);
                        setEta(s.eta);
                        setCurrentStatus(s.currentStatus);
                      }}
                      className="w-full text-left bg-[#f8fafc] hover:bg-white border border-[#e2e8f0] hover:border-[#1b3b6f] rounded-lg p-3 text-xs transition-colors cursor-pointer"
                    >
                      <div className="font-heading font-bold text-[#1b3b6f] tabular-nums">
                        {s.lrNumber}
                      </div>
                      <div className="font-semibold text-[#0f1f38]">{s.route}</div>
                      <div className="text-[#64748b] mt-0.5">{s.currentStatus}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
