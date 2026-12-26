import { createClient } from '@supabase/supabase-js';
import { SAMPLE_TRACKING_RECORDS, type TrackingRecord } from '../data/logisticsData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export interface LeadSubmission {
  contact_name: string;
  company_name: string;
  phone_whatsapp: string;
  origin_hub: string;
  destination_hub: string;
  vehicle_type: string;
  request_type: 'PACKERS_MOVERS' | 'B2B_FREIGHT' | 'VIDEO_SURVEY' | 'WRITTEN_QUOTE';
  notes?: string;
}

export interface QuoteLeadRow extends LeadSubmission {
  id: string;
  status: string;
  created_at: string;
}

export async function submitQuoteLead(lead: LeadSubmission): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('quote_leads').insert([
      {
        ...lead,
        status: 'NEW',
      },
    ]);
    return !error;
  } catch {
    return false;
  }
}

export async function fetchShipmentByLr(
  lrNumber: string
): Promise<TrackingRecord | null> {
  const normalized = lrNumber.trim().toUpperCase();
  if (!normalized) return null;

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('shipment_tracking')
        .select('*')
        .eq('lr_number', normalized)
        .maybeSingle();

      if (!error && data) {
        return {
          lrNumber: data.lr_number,
          route: data.route,
          vehicle: data.vehicle,
          eta: data.eta,
          currentStatus: data.current_status,
          events: Array.isArray(data.events) ? data.events : [],
        };
      }
    } catch {
      // Fallback to local sample records below
    }
  }

  return SAMPLE_TRACKING_RECORDS[normalized] ?? null;
}

export async function fetchAllLeads(): Promise<QuoteLeadRow[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('quote_leads')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error || !data) return [];
  return data as QuoteLeadRow[];
}

export async function updateLeadStatus(
  id: string,
  status: string
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('quote_leads')
    .update({ status })
    .eq('id', id);
  return !error;
}

export async function fetchAllShipments(): Promise<TrackingRecord[]> {
  if (!supabase) return Object.values(SAMPLE_TRACKING_RECORDS);
  const { data, error } = await supabase
    .from('shipment_tracking')
    .select('*')
    .order('updated_at', { ascending: false });

  if (error || !data) return [];
  return data.map((row) => ({
    lrNumber: row.lr_number,
    route: row.route,
    vehicle: row.vehicle,
    eta: row.eta,
    currentStatus: row.current_status,
    events: Array.isArray(row.events) ? row.events : [],
  }));
}

export async function upsertShipmentTracking(
  record: TrackingRecord
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('shipment_tracking').upsert(
    {
      lr_number: record.lrNumber.trim().toUpperCase(),
      route: record.route,
      vehicle: record.vehicle,
      eta: record.eta,
      current_status: record.currentStatus,
      events: record.events,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'lr_number' }
  );
  return !error;
}
