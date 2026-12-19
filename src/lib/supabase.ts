import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://qannauxiuhhhdjdfkjkl.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFhbm5hdXhpdWhoaGRqZGZramtsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2MzU1MDMsImV4cCI6MjExMzIxMTUwM30.VlNIVDXD0egXOvNu_6_C23nwMwmfCN0ddC7msLEIIDw";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
