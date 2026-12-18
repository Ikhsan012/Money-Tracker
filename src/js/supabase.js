import { createClient } from "@supabase/supabase-js";

const supabaseURL = import.meta.env.SUPABASE_URL;
const supabaseMasterKey = import.meta.env.SUPABASE_KEY;

export const supabase = createClient(supabaseURL, supabaseMasterKey);
