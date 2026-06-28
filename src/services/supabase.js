import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://mlbmlwuhjuovkxisqwfs.supabase.co";
const supabaseAnonKey = "sb_publishable_oZIlLVWq4qHrf2uZ1XnukA_-m4rJJt2";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;