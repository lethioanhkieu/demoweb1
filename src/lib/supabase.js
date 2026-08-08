import { createClient } from '@supabase/supabase-js';

// Đọc thông tin Supabase từ Environment Variables của Vite / Vercel
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://umjtsccigidrihhotsoe.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVtanRzY2NpZ2lkcmloaG90c29lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYxOTIzMDAsImV4cCI6MjEwMTc2ODMwMH0.oX-DUSCJOxABSPHeCnPhRKvN6-OIw7y4P6EDVRIPPo8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
