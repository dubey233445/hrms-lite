import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Missing Supabase credentials. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.");
}

export const supabase = (supabaseUrl && supabaseAnonKey)
    ? createClient(supabaseUrl, supabaseAnonKey)
    : {
        from: () => ({
            select: () => ({ data: [], error: { message: "Missing Supabase credentials" } }),
            insert: () => ({ data: null, error: { message: "Missing Supabase credentials" } }),
            delete: () => ({ error: { message: "Missing Supabase credentials" } }),
            upsert: () => ({ data: null, error: { message: "Missing Supabase credentials" } }),
        })
    };
