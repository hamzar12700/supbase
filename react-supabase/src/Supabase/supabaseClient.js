import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://otoysbqewlztkhtweogd.supabase.co"
const supabaseKey = "sb_publishable_CTRut5bMTljVUs6uc-CHTQ_qt13GOoY"

export const supabase = createClient(supabaseUrl, supabaseKey)