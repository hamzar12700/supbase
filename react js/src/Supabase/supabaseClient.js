import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zutbmqvfovskbltpdcxt.supabase.co";
const supabaseKey = "sb_publishable_-Tgr_aIAKji-dI6lGKg2Jg_AHA_pClp";

export const supabase = createClient(supabaseUrl, supabaseKey);