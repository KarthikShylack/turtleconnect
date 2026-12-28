const SUPABASE_URL = "https://hboyvohaygceqezxshuf.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_9vZQovTLHtfu2e2YS_Nzyg_iYa_Taga";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
