// Supabase istemcisi — yalnızca sunucuda, service role anahtarıyla.
// Anahtar Vercel ortam değişkeninden okunur; kodda veya GitHub'da asla yer almaz.
import { createClient } from "@supabase/supabase-js";

let client = null;

export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  if (!client) {
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    });
  }
  return client;
}
