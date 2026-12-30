# Sistem Data Pegawai BKSDA Kaltim (GitHub Pages + Supabase)

Versi ini berjalan **100% gratis** di **GitHub Pages (`*.github.io`)** dengan database & login aman di **Supabase** — HTTPS otomatis, cepat, dan **tidak pernah kena blokir "Dangerous" di Chrome** seperti InfinityFree.

Data pegawai **tidak disimpan di file GitHub**, melainkan di database Supabase yang dilindungi **Row Level Security (RLS)** sehingga pengunjung yang belum login tidak bisa melihat apa pun.

## Cara Onlinekan (± 5 Menit)

### Langkah 1: Siapkan Database di Supabase (Gratis)
1. Buka [supabase.com](https://supabase.com) → daftar/login → klik **New Project**.
2. Buka menu **SQL Editor** → salin seluruh isi file `supabase_schema.sql` → paste → klik **Run**.
   *(Otomatis membuat tabel, aturan keamanan RLS, 4 unit kerja, dan **114 pegawai aktif** lengkap dengan SK Kemenhut & SK Balai.)*
3. Buka menu **Authentication → Users → Add user → Create new user** (centang *Auto Confirm User*):
   - User 1 (Admin): email `admin@bksda-kaltim.local` | password `Admin@123!`
   - User 2 (Pegawai): email `pegawai@bksda-kaltim.local` | password `bksda_kaltim`
4. Kembali ke **SQL Editor** lalu jalankan 2 baris ini (agar role admin/pegawai aktif):
   ```sql
   INSERT INTO public.user_roles (user_id, role)
   SELECT id, 'admin' FROM auth.users WHERE email = 'admin@bksda-kaltim.local'
   ON CONFLICT (user_id) DO UPDATE SET role = 'admin';

   INSERT INTO public.user_roles (user_id, role)
   SELECT id, 'pegawai' FROM auth.users WHERE email = 'pegawai@bksda-kaltim.local'
   ON CONFLICT (user_id) DO UPDATE SET role = 'pegawai';
   ```

### Langkah 2: Isi `config.js`
1. Di Supabase, buka **Project Settings → API**.
2. Salin **Project URL** dan **anon / public key**.
3. Edit file `config.js` dan tempel nilainya:
   ```js
   SUPABASE_URL: 'https://xxxxxxxx.supabase.co',
   SUPABASE_ANON_KEY: 'eyJhbGciOi...',
   ```

### Langkah 3: Upload ke GitHub Pages (`*.github.io`)
1. Buat repository baru di [github.com](https://github.com) (mis. `datapegawai-bksda-kaltim`, Public).
2. Upload seluruh isi folder ini (`index.html`, `login.html`, `admin.html`, `config.js`, `assets/` — *jangan* upload `supabase_schema.sql` ke repo publik).
3. Di repository GitHub, buka **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
4. Tunggu ± 1 menit, website Anda langsung aktif di:
   `https://usernameanda.github.io/datapegawai-bksda-kaltim/login.html`

## Akun Login (di halaman `login.html`)
- **Pegawai** *(hanya lihat data)*: username `pegawai` | password `bksda_kaltim`
- **Admin** *(CRUD + Import CSV + Urutkan DUK)*: username `admin` | password `Admin@123!`
