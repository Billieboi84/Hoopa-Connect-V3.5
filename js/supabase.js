import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// Hoopa-Connect Supabase project
const SUPABASE_URL = "https://bibcrxsqovygwcbwwnql.supabase.co";
const SUPABASE_ANON_KEY =
  "sb_publishable_uBGrheLX4Yu6pwJ7Bvp2fg_YfXphAWG";

// Shared Supabase client
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);