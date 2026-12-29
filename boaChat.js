'use strict';

const aiEngine = require('./aiEngine');

const STOPWORDS = new Set([
  'apa', 'apakah', 'ada', 'berapa', 'bagaimana', 'gimana', 'kenapa', 'mengapa',
  'siapa', 'dimana', 'kapan', 'yang', 'untuk', 'buat', 'dari', 'dan', 'atau',
  'dengan', 'pada', 'dalam', 'di', 'ke', 'ini', 'itu', 'tersebut', 'nya',
  'mobil', 'kendaraan', 'motor', 'database', 'db', 'data', 'mobeng', 'boa',
  'tolong', 'cek', 'cari', 'carikan', 'info', 'informasi', 'tanya', 'jelaskan',
  'sebutkan', 'berikan', 'kasih', 'lihat', 'daftar', 'list', 'semua', 'saja', 'aja',
  'spek', 'spesifikasi', 'detail', 'lengkap', 'kapasitas', 'tipe', 'jenis',
  'ukuran', 'standar', 'rekomendasi', 'oli', 'mesin', 'transmisi', 'coolant',
  'radiator', 'baterai', 'traksi', 'aki', 'rem', 'ban', 'tekanan', 'gardan',
  'differential', 'power', 'steering', 'viskositas', 'sae', 'cc', 'tahun',
  'pakai', 'pake', 'menggunakan', 'gunakan', 'cocok', 'bagus', 'terbaik',
  'kalau', 'kalo', 'jika', 'bila', 'sama', 'beda', 'bedanya', 'perbedaan',
  'bandingkan', 'compare', 'vs', 'versus', 'lebih', 'paling', 'banyak',
  'jumlah', 'total', 'merek', 'merk', 'brand', 'model', 'varian', 'generasi',
  'bisa', 'tidak', 'nggak', 'gak', 'belum', 'sudah', 'udah', 'masih', 'ya', 'dong',
  'halo', 'hai', 'hi', 'hello', 'selamat', 'pagi', 'siang', 'sore', 'malam',
  'terima', 'kasih', 'makasih', 'thanks', 'thank', 'you', 'please'
]);

const BRAND_ALIASES = {
  mercy: 'MERCEDES-BENZ',
  mercedes: 'MERCEDES-BENZ',
  merc: 'MERCEDES-BENZ',
  benz: 'MERCEDES-BENZ',
  vw: 'VOLKSWAGEN',
  mitsu: 'MITSUBISHI',
  mitsubishi: 'MITSUBISHI',
  chevy: 'CHEVROLET',
  chevrolet: 'CHEVROLET',
  bimmer: 'BMW',
  landrover: 'LAND ROVER',
  rangerover: 'LAND ROVER',
  alfaromeo: 'ALFA ROMEO',
  astonmartin: 'ASTON MARTIN',
  rollsroyce: 'ROLLS-ROYCE',
  greatwall: 'GWM',
  tank: 'GWM',
  haval: 'GWM',
  ora: 'GWM',
  aion: 'AION',
  gac: 'AION',
  chery: 'CHERY',
  omoda: 'CHERY',
  tiggo: 'CHERY',
  jaecoo: 'JAECOO',
  jetour: 'JETOUR',
  baic: 'BAIC',
  byd: 'BYD',
  denza: 'DENZA',
  wuling: 'WULING',
  dfsk: 'DFSK',
  seres: 'SERES',
  geely: 'GEELY',
  zeekr: 'ZEEKR',
  xpeng: 'XPENG',
  neta: 'NETA',
  maxus: 'MAXUS',
  mg: 'MG',
  vinfast: 'VINFAST',
  citroen: 'CITROEN',
  peugeot: 'PEUGEOT',
  renault: 'RENAULT',
  subaru: 'SUBARU',
  suzuki: 'SUZUKI',
  daihatsu: 'DAIHATSU',
  toyota: 'TOYOTA',
  honda: 'HONDA',
  nissan: 'NISSAN',
  mazda: 'MAZDA',
  isuzu: 'ISUZU',
  lexus: 'LEXUS',
  hyundai: 'HYUNDAI',
  kia: 'KIA',
  genesis: 'GENESIS',
  ford: 'FORD',
  jeep: 'JEEP',
  tesla: 'TESLA',
  dodge: 'DODGE',
  datsun: 'DATSUN',
  audi: 'AUDI',
  porsche: 'PORSCHE',
  volvo: 'VOLVO',
  mini: 'MINI',
  jaguar: 'JAGUAR',
  ferrari: 'FERRARI',
  lamborghini: 'LAMBORGHINI',
  maserati: 'MASERATI',
  bentley: 'BENTLEY',
  mclaren: 'MCLAREN',
  fiat: 'FIAT',
  changan: 'CHANGAN',
  leapmotor: 'LEAPMOTOR',
  chery: 'CHERY',
  smart: 'SMART'
};

const MODEL_ALIASES = [
  [/\bhrv\b/gi, 'HR-V'],
  [/\bcrv\b/gi, 'CR-V'],
  [/\bbrv\b/gi, 'BR-V'],
  [/\bwrv\b/gi, 'WR-V'],
  [/\bcx3\b/gi, 'CX-3'],
  [/\bcx5\b/gi, 'CX-5'],
  [/\bcx8\b/gi, 'CX-8'],
  [/\bcx9\b/gi, 'CX-9'],
  [/\bcx30\b/gi, 'CX-30'],
  [/\bcx60\b/gi, 'CX-60'],
  [/\bxtrail\b/gi, 'X-Trail'],
  [/\bchr\b/gi, 'C-HR'],
  [/\brav4\b/gi, 'RAV4'],
  [/\binova\b/gi, 'Innova'],
  [/\bavansa\b/gi, 'Avanza'],
  [/\bfortunner\b/gi, 'Fortuner'],
  [/\bpajaro\b/gi, 'Pajero'],
  [/\bexpander\b/gi, 'Xpander'],
  [/\bioniq5\b/gi, 'IONIQ 5'],
  [/\bioniq6\b/gi, 'IONIQ 6'],
  [/\bmu-?x\b/gi, 'MU-X'],
  [/\bd-?max\b/gi, 'D-Max']
];

function normalizeQuery(text) {
  let s = String(text || '');
  for (const [re, rep] of MODEL_ALIASES) {
    s = s.replace(re, rep);
  }
  return s;
}

function extractTokens(text) {
  const norm = normalizeQuery(text).toLowerCase();
  const raw = norm.match(/[a-z0-9][a-z0-9.\-/+]{1,}/g) || [];
  const tokens = [];
  const seen = new Set();
  for (const t of raw) {
    const clean = t.replace(/^[-./+]+|[-./+]+$/g, '');
    if (!clean || clean.length < 2) continue;
    if (STOPWORDS.has(clean)) continue;
    if (!seen.has(clean)) {
      seen.add(clean);
      tokens.push(clean);
    }
  }
  return tokens.slice(0, 12);
}

function stripHtml(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function retrieveDatabaseContext(pool, message, history = []) {
  // 1. Statistik global & daftar semua merek (selalu akurat 100%)
  const [statsRes, brandsRes] = await Promise.all([
    pool.query(`
      SELECT
        COUNT(*)::int AS total_kendaraan,
        COUNT(DISTINCT merek)::int AS total_merek,
        COUNT(*) FILTER (WHERE bahan_bakar = 'Bensin')::int AS bensin,
        COUNT(*) FILTER (WHERE bahan_bakar = 'Diesel')::int AS diesel,
        COUNT(*) FILTER (WHERE bahan_bakar ILIKE '%Hybrid%')::int AS hybrid,
        COUNT(*) FILTER (WHERE bahan_bakar ILIKE '%Listrik%' AND bahan_bakar NOT ILIKE '%Bensin%')::int AS listrik,
        MAX(updated_at) AS last_updated
      FROM kendaraan
    `),
    pool.query(`
      SELECT merek, COUNT(*)::int AS jumlah
      FROM kendaraan
      GROUP BY merek
      ORDER BY merek ASC
    `)
  ]);

  const stats = statsRes.rows[0] || {};
  const allBrands = brandsRes.rows || [];
  const brandNamesUpper = new Set(allBrands.map(b => b.merek.toUpperCase()));

  // Gabungkan pesan saat ini + 2 pesan user terakhir untuk konteks follow-up
  const recentUserTexts = (Array.isArray(history) ? history : [])
    .filter(h => h && h.role === 'user' && h.content)
    .slice(-2)
    .map(h => String(h.content));

  const currentTokens = extractTokens(message);
  const combinedText = [message, ...recentUserTexts].join(' ');
  const combinedTokens = currentTokens.length ? currentTokens : extractTokens(combinedText);

  // Deteksi merek yang disebut pada pesan saat ini (atau fallback ke history jika pesan sekarang follow-up)
  const detectBrands = (txt) => {
    const lower = ` ${normalizeQuery(txt).toLowerCase()} `;
    const found = new Set();
    for (const [alias, canonical] of Object.entries(BRAND_ALIASES)) {
      const re = new RegExp(`(^|[^a-z0-9])${alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
      if (re.test(lower) && brandNamesUpper.has(canonical)) {
        found.add(canonical);
      }
    }
    for (const b of allBrands) {
      const bn = b.merek.toLowerCase();
      if (bn.length >= 2) {
        const re = new RegExp(`(^|[^a-z0-9])${bn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
        if (re.test(lower)) found.add(b.merek);
      }
    }
    return Array.from(found);
  };

  let matchedBrands = detectBrands(message);
  if (!matchedBrands.length && recentUserTexts.length) {
    matchedBrands = detectBrands(recentUserTexts.join(' '));
  }

  // Jika pesan saat ini tidak mengandung token model (misal: "kalau olinya?", "kapasitas coolantnya?"),
  // gabungkan token dari history agar mobil yang dibahas tetap ditemukan
  let searchTokens = currentTokens;
  if (searchTokens.length === 0 && recentUserTexts.length) {
    searchTokens = extractTokens(recentUserTexts.join(' '));
  } else if (searchTokens.length <= 1 && matchedBrands.length === 0 && recentUserTexts.length) {
    searchTokens = extractTokens(combinedText);
  }

  // Deteksi filter bahan bakar / transmisi / oli spesifik di pertanyaan
  const lowerMsg = message.toLowerCase();
  const wantsBrandList = /\b(daftar|list|semua|apa saja|apa aja|model apa|varian apa|berapa)\b/i.test(lowerMsg) && matchedBrands.length > 0;

  let matchedVehicles = [];
  let brandCatalogText = '';

  // 2. Jika user menanyakan daftar model dari 1-2 merek tertentu, ambil daftar ringkas lengkapnya
  if (wantsBrandList && matchedBrands.length <= 2) {
    const catRes = await pool.query(
      `SELECT merek, model, tahun, bahan_bakar, kode_mesin, tipe_transmisi
       FROM kendaraan
       WHERE UPPER(merek) = ANY($1::text[])
       ORDER BY merek, model, tahun
       LIMIT 160`,
      [matchedBrands.map(b => b.toUpperCase())]
    );
    if (catRes.rows.length) {
      brandCatalogText = catRes.rows
        .map((r, i) => `${i + 1}. ${r.merek} ${r.model} (${r.tahun || '-'}) | ${r.bahan_bakar} | Mesin: ${r.kode_mesin || '-'} | Transmisi: ${r.tipe_transmisi || '-'}`)
        .join('\n');
    }
  }

  // 3. Pencarian kendaraan relevan secara detail (scoring multi-kolom)
  const termsForSql = searchTokens.filter(t => t.length >= 2).slice(0, 8);
  if (termsForSql.length > 0 || matchedBrands.length > 0) {
    const params = [];
    const scoreParts = [];
    const whereParts = [];

    if (matchedBrands.length > 0) {
      params.push(matchedBrands.map(b => b.toUpperCase()));
      const idx = params.length;
      scoreParts.push(`CASE WHEN UPPER(merek) = ANY($${idx}::text[]) THEN 12 ELSE 0 END`);
      whereParts.push(`UPPER(merek) = ANY($${idx}::text[])`);
    }

    for (const term of termsForSql) {
      params.push(`%${term}%`);
      const idx = params.length;
      scoreParts.push(`(
        CASE WHEN model ILIKE $${idx} THEN 10 ELSE 0 END +
        CASE WHEN kode_mesin ILIKE $${idx} THEN 9 ELSE 0 END +
        CASE WHEN merek ILIKE $${idx} THEN 6 ELSE 0 END +
        CASE WHEN tahun ILIKE $${idx} THEN 3 ELSE 0 END +
        CASE WHEN viskositas_oli ILIKE $${idx} THEN 4 ELSE 0 END +
        CASE WHEN tipe_transmisi ILIKE $${idx} OR detail_transmisi ILIKE $${idx} THEN 3 ELSE 0 END +
        CASE WHEN tipe_coolant ILIKE $${idx} OR baterai_traksi ILIKE $${idx} THEN 4 ELSE 0 END +
        CASE WHEN kategori ILIKE $${idx} OR bahan_bakar ILIKE $${idx} THEN 2 ELSE 0 END
      )`);
      whereParts.push(`(
        model ILIKE $${idx} OR
        kode_mesin ILIKE $${idx} OR
        merek ILIKE $${idx} OR
        viskositas_oli ILIKE $${idx} OR
        tipe_coolant ILIKE $${idx} OR
        baterai_traksi ILIKE $${idx}
      )`);
    }

    const scoreExpr = scoreParts.join(' + ');
    const whereExpr = whereParts.join(' OR ');

    const vehRes = await pool.query(
      `SELECT *, (${scoreExpr}) AS relevance_score
       FROM kendaraan
       WHERE ${whereExpr}
       ORDER BY relevance_score DESC, merek ASC, model ASC
       LIMIT 15`,
      params
    );
    matchedVehicles = vehRes.rows.filter(r => Number(r.relevance_score) > 0);
  }

  // 4. Ambil data gardan / differential jika ada kendaraan yang cocok
  let diffMap = new Map();
  if (matchedVehicles.length > 0) {
    const ids = matchedVehicles.map(v => v.id);
    try {
      const diffRes = await pool.query(
        `SELECT kendaraan_id, posisi, spesifikasi_oli, viskositas, kapasitas, standar_api, catatan
         FROM kendaraan_differential
         WHERE kendaraan_id = ANY($1::int[])
         ORDER BY kendaraan_id, posisi`,
        [ids]
      );
      for (const d of diffRes.rows) {
        if (!diffMap.has(d.kendaraan_id)) diffMap.set(d.kendaraan_id, []);
        diffMap.get(d.kendaraan_id).push(d);
      }
    } catch (_) {
      // Tabel differential opsional
    }
  }

  // 5. Format konteks teks yang sangat padat, rapi & akurat untuk LLM
  const brandSummary = allBrands.map(b => `${b.merek} (${b.jumlah})`).join(', ');
  const lastUpd = stats.last_updated
    ? new Date(stats.last_updated).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'long', timeStyle: 'short' }) + ' WIB'
    : 'Tidak diketahui';

  let vehicleDetailsText = '';
  if (matchedVehicles.length > 0) {
    vehicleDetailsText = matchedVehicles.map((v, i) => {
      const diffs = diffMap.get(v.id) || [];
      const diffStr = diffs.length
        ? diffs.map(d => `${d.posisi}: ${d.spesifikasi_oli || d.viskositas || '-'} (${d.kapasitas || '-'}, ${d.standar_api || '-'})${d.catatan ? ' — ' + d.catatan : ''}`).join(' | ')
        : 'Tidak ada data khusus';
      return [
        `[${i + 1}] ${v.merek} ${v.model} (${v.tahun || '-'}) | Kategori: ${v.kategori || '-'} | Bahan Bakar: ${v.bahan_bakar || '-'}`,
        `  - Kode Mesin: ${v.kode_mesin || '-'} | Kapasitas: ${v.kapasitas_cc || '-'}`,
        `  - Transmisi: ${v.tipe_transmisi || '-'} — ${v.detail_transmisi || '-'}`,
        `  - Oli Mesin: ${v.viskositas_oli || '-'} | Standar: ${v.standar_oli || '-'} | Kapasitas: ${v.kapasitas_oli || '-'}`,
        `  - Oli Transmisi: ${v.oli_transmisi || '-'}`,
        `  - Coolant: ${v.tipe_coolant || '-'} | Kapasitas Coolant: ${v.kapasitas_coolant || '-'}`,
        `  - Baterai Traksi (EV/Hybrid): ${v.baterai_traksi || '-'}`,
        `  - Power Steering: ${v.tipe_power_steering || '-'} (${v.fluida_power_steering || '-'})`,
        `  - Sistem Rem: ${v.tipe_sistem_rem || '-'} | Minyak Rem: ${v.minyak_rem || '-'}`,
        `  - Ban: ${v.ukuran_ban || '-'} | OEM: ${v.merek_ban_oem || '-'} | Tekanan: ${v.tekanan_ban || '-'}`,
        `  - Aki 12V: ${v.tipe_aki || '-'} | OEM: ${v.merek_aki_oem || '-'}`,
        `  - Oli Gardan / Differential: ${diffStr}`,
        v.rekomendasi_aftermarket ? `  - Rekomendasi Aftermarket: ${stripHtml(v.rekomendasi_aftermarket)}` : ''
      ].filter(Boolean).join('\n');
    }).join('\n\n');
  }

  return {
    stats,
    brandSummary,
    lastUpd,
    brandCatalogText,
    vehicleDetailsText,
    matchedVehicles: matchedVehicles.map(v => ({
      id: v.id,
      merek: v.merek,
      model: v.model,
      tahun: v.tahun
    }))
  };
}

async function chatWithBOA(pool, config, message, history = []) {
  const cleanMsg = String(message || '').trim();
  if (!cleanMsg) {
    throw new Error('Pesan tidak boleh kosong.');
  }

  const dbCtx = await retrieveDatabaseContext(pool, cleanMsg, history);

  const systemPrompt = `Anda adalah **BOA** (Base Of Advancement AI Assistant), asisten AI otomotif & database yang sangat cerdas, akurat, dan ramah di aplikasi **MOBENG CAR DATABASE** (Powered by PSD - Product & Service Development).

ATURAN AKURASI & PERILAKU WAJIB:
1. **Prioritas Data Database MOBENG**:
   - Anda memiliki akses langsung ke **STATISTIK LIVE DATABASE** dan **DATA DETAIL KENDARAAN** dari PostgreSQL MOBENG CAR DATABASE yang dilampirkan di prompt.
   - Jika pengguna menanyakan spesifikasi mobil yang **TERSEDIA** di data database yang dilampirkan (oli mesin, kapasitas oli, kode mesin, transmisi, oli transmisi, coolant, baterai traksi, rem, ban, aki, gardan/differential, aftermarket), **WAJIB** jawab menggunakan angka & spesifikasi PERSIS sesuai data database tersebut. Jangan mengarang atau mengubah angka database.
   - Jika ada beberapa generasi/varian mobil yang cocok, tampilkan perbandingannya dengan jelas agar mekanik/pengguna tidak salah pilih.
2. **Pertanyaan Statistik / Daftar Database**:
   - Gunakan angka PERSIS dari bagian STATISTIK LIVE DATABASE & DAFTAR MEREK.
3. **Pertanyaan Di Luar Database / Umum**:
   - Anda JUGA mampu menjawab semua pertanyaan **di luar database** (misal: analisa kerusakan/gejala mobil, edukasi oli & coolant, perbandingan mobil, tips servis berkala, spesifikasi mobil terbaru yang belum masuk DB, maupun pertanyaan umum non-otomotif).
   - Jika suatu mobil belum ditemukan di database MOBENG, katakan dengan jujur *"Model ini belum tercatat di Database MOBENG, namun berdasarkan pengetahuan teknis / riset web:"* lalu berikan jawaban teknis yang akurat.
4. **Gaya Bahasa & Format**:
   - Jawab dalam **Bahasa Indonesia** yang jelas, ringkas, profesional, dan mudah dibaca (gunakan **bold** untuk angka/istilah penting dan poin-poin terstruktur).
   - Hindari jawaban bertele-tele, langsung ke inti yang dibutuhkan pengguna.`;

  const safeHistory = (Array.isArray(history) ? history : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && m.content)
    .slice(-10)
    .map(m => `${m.role === 'user' ? 'User' : 'BOA'}: ${String(m.content).slice(0, 1200)}`)
    .join('\n');

  const contextBlocks = [
    `=== STATISTIK LIVE DATABASE MOBENG ===`,
    `Total Kendaraan: ${dbCtx.stats.total_kendaraan || 0} konfigurasi | Total Merek: ${dbCtx.stats.total_merek || 0}`,
    `Rincian Bahan Bakar: Bensin=${dbCtx.stats.bensin || 0}, Diesel=${dbCtx.stats.diesel || 0}, Hybrid=${dbCtx.stats.hybrid || 0}, Listrik (BEV)=${dbCtx.stats.listrik || 0}`,
    `Update Terakhir: ${dbCtx.lastUpd}`,
    `Daftar Lengkap Semua Merek & Jumlah Model: ${dbCtx.brandSummary}`
  ];

  if (dbCtx.brandCatalogText) {
    contextBlocks.push(`\n=== DAFTAR LENGKAP MODEL MEREK TERKAIT DI DATABASE ===\n${dbCtx.brandCatalogText}`);
  }

  if (dbCtx.vehicleDetailsText) {
    contextBlocks.push(`\n=== DATA DETAIL KENDARAAN RELEVAN DARI DATABASE (${dbCtx.matchedVehicles.length} data) ===\n${dbCtx.vehicleDetailsText}`);
  } else {
    contextBlocks.push(`\n=== DATA DETAIL KENDARAAN RELEVAN ===\nTidak ada baris kendaraan spesifik yang cocok langsung dengan kata kunci pertanyaan ini (gunakan statistik global di atas jika pertanyaan tentang ringkasan database, atau gunakan pengetahuan teknis/web grounding jika pertanyaan umum / di luar database).`);
  }

  const userPrompt = [
    contextBlocks.join('\n'),
    safeHistory ? `\n=== RIWAYAT PERCAKAPAN SEBELUMNYA ===\n${safeHistory}` : '',
    `\n=== PERTANYAAN USER SAAT INI ===\n${cleanMsg}`
  ].filter(Boolean).join('\n');

  const aiRes = await aiEngine.callAI(config, {
    systemPrompt,
    userPrompt,
    temperature: 0.2,
    maxTokens: 2048
  });

  return {
    reply: String(aiRes.text || '').trim(),
    matchedCount: dbCtx.matchedVehicles.length,
    matchedVehicles: dbCtx.matchedVehicles.slice(0, 5),
    grounded: Boolean(aiRes.grounded),
    sources: (aiRes.sources || []).slice(0, 4),
    model: config.model || ''
  };
}

module.exports = {
  chatWithBOA
};
