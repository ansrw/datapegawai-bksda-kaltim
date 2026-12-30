/**
 * Konfigurasi Supabase untuk GitHub Pages (*.github.io)
 * Ganti SUPABASE_URL dan SUPABASE_ANON_KEY dengan nilai dari:
 * Supabase Dashboard -> Project Settings -> API
 *
 * Catatan: ANON KEY aman ditaruh di frontend karena data pegawai
 * dilindungi oleh Row Level Security (RLS) di Supabase.
 */
window.APP_CONFIG = {
  SUPABASE_URL: 'https://GANTI-DENGAN-PROJECT-ID.supabase.co',
  SUPABASE_ANON_KEY: 'GANTI-DENGAN-SUPABASE-ANON-KEY',
  EMAIL_DOMAIN: 'bksda-kaltim.local',
  APP_TITLE: 'DATA PEGAWAI BKSDA KALTIM',
  APP_SUBTITLE: 'Balai Konservasi Sumber Daya Alam Kalimantan Timur',
};
