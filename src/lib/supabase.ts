import { createClient, SupabaseClient } from "@supabase/supabase-js";

// ============================================================
// Supabase configuration
// Add your keys to .env.local:
//   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
//   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
// ============================================================

let _client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (_client) return _client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("Supabase keys not configured. Add them to .env.local");
  }
  _client = createClient(url, key);
  return _client;
}

// ============================================================
// Save a booking appointment to the "appointments" table.
// Create this table in Supabase with columns:
//   id (uuid, default gen_random_uuid())
//   created_at (timestamptz, default now())
//   name (text)
//   phone (text)
//   email (text)
//   service (text)
//   date (date)
//   time (text)
//   message (text)
//   status (text, default 'pending')
// ============================================================

export async function saveAppointment(data: {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
}) {
  const { error } = await getClient().from("appointments").insert([data]);
  if (error) throw error;
}
