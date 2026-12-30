/**
 * Helper bersama untuk GitHub Pages + Supabase
 */
(function () {
  const cfg = window.APP_CONFIG || {};

  function isConfigured() {
    return (
      cfg.SUPABASE_URL &&
      cfg.SUPABASE_ANON_KEY &&
      !cfg.SUPABASE_URL.includes('GANTI-DENGAN') &&
      !cfg.SUPABASE_ANON_KEY.includes('GANTI-DENGAN')
    );
  }

  function createClient() {
    if (!window.supabase || !window.supabase.createClient) {
      throw new Error('Library Supabase gagal dimuat.');
    }
    return window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  }

  function usernameToEmail(input) {
    const clean = String(input || '').trim().toLowerCase();
    if (clean.includes('@')) return clean;
    return `${clean}@${cfg.EMAIL_DOMAIN || 'bksda-kaltim.local'}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTanggalIndo(dateStr) {
    if (!dateStr) return '-';
    const bulan = [
      '', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];
    const parts = String(dateStr).slice(0, 10).split('-');
    if (parts.length !== 3) return dateStr;
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    const d = parseInt(parts[2], 10);
    if (!y || !m || !d) return dateStr;
    return `${d} ${bulan[m]} ${y}`;
  }

  const PANGKAT_LIST = [
    ['IV/e', 'Pembina Utama (IV/e)'],
    ['IV/d', 'Pembina Utama Madya (IV/d)'],
    ['IV/c', 'Pembina Utama Muda (IV/c)'],
    ['IV/b', 'Pembina Tingkat I (IV/b)'],
    ['IV/a', 'Pembina (IV/a)'],
    ['III/d', 'Penata Tingkat I (III/d)'],
    ['III/c', 'Penata (III/c)'],
    ['III/b', 'Penata Muda Tingkat I (III/b)'],
    ['III/a', 'Penata Muda (III/a)'],
    ['II/d', 'Pengatur Tingkat I (II/d)'],
    ['II/c', 'Pengatur (II/c)'],
    ['II/b', 'Pengatur Muda Tingkat I (II/b)'],
    ['II/a', 'Pengatur Muda (II/a)'],
    ['I/d', 'Juru Tingkat I (I/d)'],
    ['I/c', 'Juru (I/c)'],
    ['I/b', 'Juru Muda Tingkat I (I/b)'],
    ['I/a', 'Juru Muda (I/a)'],
    ['PPPK-X', 'Ahli Pertama (Golongan X)'],
    ['PPPK-IX', 'Golongan IX (PPPK)'],
    ['PPPK-VIII', 'Terampil (Golongan VIII)'],
    ['PPPK-VII', 'Terampil (Golongan VII)'],
    ['PPPK-VI', 'Terampil (Golongan VI)'],
    ['PPPK-V', 'Golongan V (PPPK)'],
    ['PPPK-III', 'Golongan III (PPPK)'],
    ['PPPK-I', 'Golongan I (PPPK)'],
  ];

  const RANK_SCORES = {
    'IV/e': 170, 'IV/d': 160, 'IV/c': 150, 'IV/b': 140, 'IV/a': 130,
    'III/d': 120, 'III/c': 110, 'III/b': 100, 'III/a': 90,
    'II/d': 80, 'II/c': 70, 'II/b': 60, 'II/a': 50,
    'I/d': 40, 'I/c': 30, 'I/b': 20, 'I/a': 10,
    'PPPK-X': 9, 'PPPK-IX': 8, 'PPPK-VIII': 7, 'PPPK-VII': 6, 'PPPK-VI': 5, 'PPPK-V': 4,
    'PPPK-III': 2, 'PPPK-I': 1,
  };

  function extractGolonganKode(pangkatText) {
    const t = String(pangkatText || '').trim();
    let m = t.match(/\b(IV|III|II|I)\s*\/\s*([a-eA-E])\b/);
    if (m) return m[1].toUpperCase() + '/' + m[2].toLowerCase();
    m = t.match(/\bGol(?:ongan|\.)?\s*(X|IX|VIII|VII|VI|V|IV|III|II|I)\b/i);
    if (m) return 'PPPK-' + m[1].toUpperCase();
    return '';
  }

  function rankScore(kode) {
    return RANK_SCORES[kode] || 0;
  }

  function jabatanScore(jabatan) {
    const j = String(jabatan || '').toLowerCase();
    if (j.includes('kepala balai')) return 100;
    if (j.includes('kepala subbagian')) return 85;
    if (j.includes('kepala seksi')) return 85;
    if (j.includes('ahli utama')) return 80;
    if (j.includes('ahli madya')) return 70;
    if (j.includes('ahli muda')) return 60;
    if (j.includes('ahli pertama')) return 50;
    if (j.includes('penyelia')) return 40;
    if (j.includes('mahir')) return 30;
    if (j.includes('terampil')) return 20;
    if (j.includes('pemula')) return 10;
    return 0;
  }

  function sortDuk(rows) {
    return [...rows].sort((a, b) => {
      const ka = a.golongan_kode || extractGolonganKode(a.pangkat_gol);
      const kb = b.golongan_kode || extractGolonganKode(b.pangkat_gol);
      const sa = rankScore(ka);
      const sb = rankScore(kb);
      if (sa !== sb) return sb - sa;

      const ta = a.tmt_pangkat || '9999-12-31';
      const tb = b.tmt_pangkat || '9999-12-31';
      if (ta !== tb) return ta.localeCompare(tb);

      const ja = jabatanScore(a.jabatan);
      const jb = jabatanScore(b.jabatan);
      if (ja !== jb) return jb - ja;

      const na = String(a.nip || '').replace(/\D/g, '');
      const nb = String(b.nip || '').replace(/\D/g, '');
      if (na && nb && na !== nb) return na.localeCompare(nb);

      return String(a.nama_lengkap || '').localeCompare(String(b.nama_lengkap || ''));
    });
  }

  async function getUserRole(client, userId) {
    const { data } = await client
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .maybeSingle();
    return data?.role || 'pegawai';
  }

  window.BKSDA = {
    isConfigured,
    createClient,
    usernameToEmail,
    escapeHtml,
    formatTanggalIndo,
    PANGKAT_LIST,
    extractGolonganKode,
    rankScore,
    sortDuk,
    getUserRole,
  };
})();
