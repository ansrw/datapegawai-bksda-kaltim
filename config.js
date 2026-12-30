/**
 * Konfigurasi Supabase untuk GitHub Pages (*.github.io)
 * Catatan: Publishable/Anon key aman ditaruh di frontend karena data pegawai
 * dilindungi oleh Row Level Security (RLS) di Supabase.
 */
window.APP_CONFIG = {
  SUPABASE_URL: 'https://hgvcmzpxlvuqzipvwdhv.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_cqpEmsFQ6nNq7-oK4w_D6g_y21DUlaq',
  EMAIL_DOMAIN: 'bksda-kaltim.local',
  APP_TITLE: 'DATA PEGAWAI BKSDA KALTIM',
  APP_SUBTITLE: 'Balai Konservasi Sumber Daya Alam Kalimantan Timur',
};
