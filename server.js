'use strict';
require('dotenv').config();

const express  = require('express');
const cors     = require('cors');
const path     = require('path');
const pool     = require('./db');
const aiEngine = require('./aiEngine');
const auth     = require('./auth');
const boaChat  = require('./boaChat');

const app  = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = (process.env.ADMIN_KEY || 'change-me').trim();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.get('/manifest.webmanifest', (req, res) => {
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'public', 'manifest.webmanifest'));
});
app.get('/sw.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(__dirname, 'public', 'sw.js'));
});
app.use(express.static(path.join(__dirname, 'public')));

// ── Auth Middleware (RBAC + Backward-Compatible Admin Key) ────────────────────
async function resolveAuthUser(req) {
  const token = auth.extractBearerToken(req);
  if (!token) return null;
  const payload = auth.verifyToken(token);
  if (!payload || !payload.id) return null;
  try {
    const { rows } = await pool.query(
      'SELECT id, email, name, role, is_active FROM app_users WHERE id = $1 LIMIT 1',
      [payload.id]
    );
    if (!rows.length || !rows[0].is_active) return null;
    return rows[0];
  } catch (_) {
    return null;
  }
}

async function requireAuth(req, res, next) {
  const user = await resolveAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Silakan login terlebih dahulu.' });
  }
  req.user = user;
  next();
}

async function requireAdmin(req, res, next) {
  // 1. Cek Bearer token (role: admin / superadmin)
  const user = await resolveAuthUser(req);
  if (user && (user.role === 'admin' || user.role === 'superadmin')) {
    req.user = user;
    return next();
  }
  // 2. Fallback: cek x-admin-key
  const key = String(req.headers['x-admin-key'] || '').trim();
  if (key && key === ADMIN_KEY) {
    return next();
  }
  if (user) {
    return res.status(403).json({ error: 'Akses ditolak — fitur ini khusus Admin / Super Admin.' });
  }
  return res.status(401).json({ error: 'Unauthorized — silakan login sebagai Admin/Super Admin atau masukkan Admin Key.' });
}

async function requireSuperAdmin(req, res, next) {
  const user = await resolveAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Silakan login sebagai Super Admin terlebih dahulu.' });
  }
  if (user.role !== 'superadmin') {
    return res.status(403).json({ error: 'Akses ditolak — User Management hanya untuk Super Admin.' });
  }
  req.user = user;
  next();
}

// ── Helper: canonical model grouping ──────────────────────────────────────────
function canonicalModel(model, merek) {
  let s = (model || '').trim();
  const clean = s.replace(/^(All New|Grand New|The New|New|All-New)\s+/i, '');

  if (merek === 'TOYOTA') {
    if (/avanza/i.test(clean)) return 'Avanza';
    if (/veloz/i.test(clean)) return 'Veloz';
    if (/innova/i.test(clean)) return 'Innova';
    if (/kijang/i.test(clean)) return 'Kijang';
    if (/camry/i.test(clean)) return 'Camry';
    if (/corolla/i.test(clean)) return 'Corolla';
    if (/fortuner/i.test(clean)) return 'Fortuner';
    if (/hilux/i.test(clean)) return 'Hilux';
    if (/alphard|vellfire/i.test(clean)) return 'Alphard / Vellfire';
    if (/yaris/i.test(clean)) return 'Yaris';
    if (/agya/i.test(clean)) return 'Agya';
    if (/calya/i.test(clean)) return 'Calya';
    if (/rush/i.test(clean)) return 'Rush';
    if (/raize/i.test(clean)) return 'Raize';
    if (/vios|limo/i.test(clean)) return 'Vios';
    if (/land cruiser/i.test(clean)) return 'Land Cruiser';
    if (/hiace|hi ace/i.test(clean)) return 'HiAce';
    if (/sienta/i.test(clean)) return 'Sienta';
    if (/voxy/i.test(clean)) return 'Voxy';
    if (/c-hr/i.test(clean)) return 'C-HR';
    if (/bz4x/i.test(clean)) return 'bZ4X';
    if (/prius/i.test(clean)) return 'Prius';
    if (/urban cruiser/i.test(clean)) return 'Urban Cruiser';
  }
  if (merek === 'HONDA') {
    if (/brio/i.test(clean)) return 'Brio';
    if (/br-v/i.test(clean)) return 'BR-V';
    if (/hr-v/i.test(clean)) return 'HR-V';
    if (/cr-v/i.test(clean)) return 'CR-V';
    if (/wr-v/i.test(clean)) return 'WR-V';
    if (/city/i.test(clean)) return 'City';
    if (/civic/i.test(clean)) return 'Civic';
    if (/accord/i.test(clean)) return 'Accord';
    if (/jazz/i.test(clean)) return 'Jazz';
    if (/mobilio/i.test(clean)) return 'Mobilio';
    if (/freed/i.test(clean)) return 'Freed';
    if (/odyssey/i.test(clean)) return 'Odyssey';
    if (/step wgn/i.test(clean)) return 'Step WGN';
  }
  if (merek === 'MITSUBISHI') {
    if (/xpander/i.test(clean)) return 'Xpander';
    if (/pajero/i.test(clean)) return 'Pajero / Pajero Sport';
    if (/triton|strada/i.test(clean)) return 'Triton';
    if (/outlander/i.test(clean)) return 'Outlander';
    if (/colt l300|l300/i.test(clean)) return 'Colt L300';
    if (/colt t120/i.test(clean)) return 'Colt T120';
    if (/canter|colt diesel/i.test(clean)) return 'Canter / Colt Diesel';
    if (/destinator/i.test(clean)) return 'Destinator';
    if (/eclipse/i.test(clean)) return 'Eclipse Cross';
    if (/mirage/i.test(clean)) return 'Mirage';
    if (/xforce|x force/i.test(clean)) return 'Xforce';
    if (/lancer/i.test(clean)) return 'Lancer';
  }
  if (merek === 'DAIHATSU') {
    if (/xenia/i.test(clean)) return 'Xenia';
    if (/terios/i.test(clean)) return 'Terios';
    if (/sigra/i.test(clean)) return 'Sigra';
    if (/ayla/i.test(clean)) return 'Ayla';
    if (/rocky/i.test(clean)) return 'Rocky';
    if (/gran max/i.test(clean)) return 'Gran Max';
    if (/luxio/i.test(clean)) return 'Luxio';
    if (/sirion/i.test(clean)) return 'Sirion';
    if (/taruna/i.test(clean)) return 'Taruna';
    if (/taft|feroza/i.test(clean)) return 'Taft / Feroza';
  }
  if (merek === 'SUZUKI') {
    if (/ertiga/i.test(clean)) return 'Ertiga';
    if (/xl7/i.test(clean)) return 'XL7';
    if (/baleno/i.test(clean)) return 'Baleno';
    if (/jimny/i.test(clean)) return 'Jimny';
    if (/ignis/i.test(clean)) return 'Ignis';
    if (/swift/i.test(clean)) return 'Swift';
    if (/s-presso/i.test(clean)) return 'S-Presso';
    if (/apv/i.test(clean)) return 'APV';
    if (/carry/i.test(clean)) return 'Carry';
    if (/karimun/i.test(clean)) return 'Karimun';
    if (/vitara|escudo/i.test(clean)) return 'Vitara / Escudo';
    if (/sx4/i.test(clean)) return 'SX4';
    if (/fronx/i.test(clean)) return 'Fronx';
  }
  if (merek === 'HYUNDAI') {
    if (/ioniq 5/i.test(clean)) return 'Ioniq 5';
    if (/ioniq 6/i.test(clean)) return 'Ioniq 6';
    if (/ioniq/i.test(clean)) return 'Ioniq';
    if (/kona/i.test(clean)) return 'Kona';
    if (/creta/i.test(clean)) return 'Creta';
    if (/stargazer/i.test(clean)) return 'Stargazer';
    if (/santa fe|santafe/i.test(clean)) return 'Santa Fe';
    if (/palisade/i.test(clean)) return 'Palisade';
    if (/staria/i.test(clean)) return 'Staria';
    if (/h-1|starex/i.test(clean)) return 'H-1';
    if (/tucson/i.test(clean)) return 'Tucson';
    if (/venue/i.test(clean)) return 'Venue';
  }
  if (merek === 'WULING') {
    if (/air ev/i.test(clean)) return 'Air EV';
    if (/binguo/i.test(clean)) return 'Binguo EV';
    if (/cloud/i.test(clean)) return 'Cloud EV';
    if (/almaz/i.test(clean)) return 'Almaz';
    if (/alvez|alves/i.test(clean)) return 'Alvez';
    if (/cortez/i.test(clean)) return 'Cortez';
    if (/confero/i.test(clean)) return 'Confero';
    if (/formo/i.test(clean)) return 'Formo';
  }

  let base = clean.split(/[\(\/]/)[0].trim();
  base = base.replace(/\s+\d+(\.\d+)?.*$/, '').trim();
  return base || clean.split(' ')[0] || s;
}

// ── Helper: build WHERE clause dari query params ──────────────────────────────
const DESC_BENSIN   = 'Bensin';
const DESC_DIESEL   = 'Diesel';
const DESC_HYBRID   = 'Bensin + Listrik (Hybrid HEV / PHEV)';
const DESC_LISTRIK  = 'Listrik (BEV)';

function buildFilter(query) {
  const conditions = [];
  const values     = [];
  let   idx        = 1;

  if (query.q) {
    conditions.push(
      `(merek ILIKE $${idx} OR model ILIKE $${idx} OR kode_mesin ILIKE $${idx} OR kategori ILIKE $${idx} OR tahun ILIKE $${idx})`
    );
    values.push(`%${query.q}%`);
    idx++;
  }
  if (query.fuel && query.fuel !== 'all') {
    const f = query.fuel.toLowerCase();
    if (f === 'bensin') {
      conditions.push(`bahan_bakar = $${idx++}`);
      values.push('Bensin');
    } else if (f === 'diesel') {
      conditions.push(`bahan_bakar = $${idx++}`);
      values.push('Diesel');
    } else if (f === 'hybrid') {
      conditions.push(`bahan_bakar ILIKE $${idx++}`);
      values.push('%Hybrid%');
    } else if (f === 'listrik') {
      conditions.push(`bahan_bakar ILIKE $${idx++}`);
      values.push('%Listrik%');
    } else {
      conditions.push(`bahan_bakar ILIKE $${idx++}`);
      values.push(query.fuel);
    }
  }
  if (query.brand) {
    conditions.push(`merek ILIKE $${idx++}`);
    values.push(query.brand);
  }
  if (query.variant) {
    conditions.push(`model = $${idx++}`);
    values.push(query.variant);
  } else if (query.model) {
    const parts = query.model.split('/').map(p => p.trim()).filter(Boolean);
    if (parts.length > 1) {
      const orConds = [];
      for (const p of parts) {
        orConds.push(`model ILIKE $${idx++}`);
        values.push(`%${p}%`);
      }
      conditions.push(`(${orConds.join(' OR ')})`);
    } else {
      conditions.push(`model ILIKE $${idx++}`);
      values.push(`%${query.model}%`);
    }
  }
  if (query.trans) {
    conditions.push(`tipe_transmisi = $${idx++}`);
    values.push(query.trans);
  }
  if (query.category) {
    conditions.push(`kategori ILIKE $${idx++}`);
    values.push(query.category);
  }
  if (query.ps === 'eps') {
    conditions.push(`tipe_power_steering ILIKE $${idx++}`);
    values.push('%Elektrik%');
  }
  if (query.ps === 'hydraulic') {
    conditions.push(`(tipe_power_steering = 'Hidrolik' OR tipe_power_steering LIKE 'Hidrolik (%')`);
  }

  const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';
  return { where, values, idx };
}

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/health
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/health', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT NOW() AS now');
    res.json({ status: 'ok', db_time: rows[0].now });
  } catch (e) {
    res.status(500).json({ status: 'error', message: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/brands  — daftar merek unik (untuk dropdown)
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/brands', requireAuth, async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT DISTINCT merek FROM kendaraan ORDER BY merek`
    );
    res.json(rows.map(r => r.merek));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/models — daftar model & varian/generasi (bisa difilter per brand)
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/models', requireAuth, async (req, res) => {
  try {
    const { brand } = req.query;
    let queryText = 'SELECT id, merek, model, tahun, kategori FROM kendaraan';
    const params = [];
    if (brand) {
      queryText += ' WHERE merek ILIKE $1';
      params.push(brand);
    }
    queryText += ' ORDER BY merek, model, tahun';
    const { rows } = await pool.query(queryText, params);

    const modelMap = new Map();
    for (const r of rows) {
      const base = canonicalModel(r.model, r.merek);
      if (!modelMap.has(base)) {
        modelMap.set(base, {
          name: base,
          merek: r.merek,
          count: 0,
          variants: []
        });
      }
      const entry = modelMap.get(base);
      entry.count++;
      entry.variants.push({
        id: r.id,
        model: r.model,
        tahun: r.tahun
      });
    }

    const models = Array.from(modelMap.values()).sort((a, b) => a.name.localeCompare(b.name));
    res.json(models);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/categories — daftar kategori unik (untuk dropdown)
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/categories', requireAuth, async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT DISTINCT kategori FROM kendaraan ORDER BY kategori`
    );
    res.json(rows.map(r => r.kategori));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/stats — statistik total
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/stats', requireAuth, async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      WITH meta AS (
        SELECT
          COUNT(*)                                                                                 AS total,
          COUNT(DISTINCT merek)                                                                    AS brands,
          COUNT(DISTINCT merek || '|' || model)                                                    AS models,
          COUNT(*) FILTER (WHERE bahan_bakar = 'Bensin')                                           AS bensin,
          COUNT(*) FILTER (WHERE bahan_bakar = 'Diesel')                                           AS diesel,
          COUNT(*) FILTER (WHERE bahan_bakar ILIKE '%Hybrid%')                                    AS hybrid,
          COUNT(*) FILTER (WHERE bahan_bakar ILIKE '%Listrik%' AND bahan_bakar NOT ILIKE '%Bensin%') AS listrik,
          MAX(GREATEST(COALESCE(updated_at, created_at), COALESCE(created_at, updated_at)))        AS last_updated
        FROM kendaraan
      )
      SELECT
        total, brands, models, bensin, diesel, hybrid, listrik,
        last_updated,
        (last_updated + INTERVAL '1 month') AS next_update_due,
        FLOOR(EXTRACT(EPOCH FROM (NOW() - last_updated)) / 86400)::int AS days_since_update,
        GREATEST(0, CEIL(EXTRACT(EPOCH FROM ((last_updated + INTERVAL '1 month') - NOW())) / 86400))::int AS days_until_due,
        (NOW() >= (last_updated + INTERVAL '1 month')) AS update_due
      FROM meta
    `);
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/kendaraan  — list dengan filter & paginasi
// Query params: q, fuel, brand, trans, category, ps, page, limit
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/kendaraan', requireAuth, async (req, res) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page  || '1'));
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit || '24')));
    const offset = (page - 1) * limit;

    const { where, values, idx } = buildFilter(req.query);

    const countRes = await pool.query(
      `SELECT COUNT(*) AS total FROM kendaraan ${where}`,
      values
    );
    const total = parseInt(countRes.rows[0].total);

    const dataRes = await pool.query(
      `SELECT k.*,
         (SELECT COUNT(*) FROM kendaraan_differential d WHERE d.kendaraan_id = k.id) > 0 AS has_differential
       FROM kendaraan k ${where}
       ORDER BY k.merek, k.model, k.tahun
       LIMIT $${idx} OFFSET $${idx + 1}`,
      [...values, limit, offset]
    );

    res.json({
      data:        dataRes.rows,
      total,
      page,
      limit,
      total_pages: Math.ceil(total / limit),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/kendaraan/:id — detail satu kendaraan
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/kendaraan/:id', requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM kendaraan WHERE id = $1`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Data tidak ditemukan.' });

    // Fetch differential data (urut: Depan, Belakang, Transfer Case)
    const diffRes = await pool.query(
      `SELECT * FROM kendaraan_differential
       WHERE kendaraan_id = $1
       ORDER BY CASE posisi
         WHEN 'Depan' THEN 1
         WHEN 'Belakang' THEN 2
         WHEN 'Transfer Case' THEN 3
         ELSE 4
       END, id`,
      [req.params.id]
    );

    res.json({ ...rows[0], differentials: diffRes.rows });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/export/csv — export hasil filter ke CSV (wajib Admin Key)
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/export/csv', requireAdmin, async (req, res) => {
  try {
    const { where, values } = buildFilter(req.query);
    const { rows } = await pool.query(
      `SELECT * FROM kendaraan ${where} ORDER BY merek, model`,
      values
    );

    const header = [
      'Merek','Model','Tahun','Kategori','Bahan Bakar','Kode Mesin',
      'Kapasitas CC','Tipe Transmisi','Detail Transmisi','Viskositas Oli',
      'Standar Oli','Kapasitas Oli','Oli Transmisi','Tipe Coolant','Kapasitas Coolant',
      'Tipe Power Steering','Fluida Power Steering','Tipe Sistem Rem','Minyak Rem',
      'Ukuran Ban','Merek Ban OEM','Tekanan Ban',
      'Tipe Aki','Merek Aki OEM','Baterai Traksi','Rekomendasi Aftermarket'
    ].join(',');

    const csvRows = rows.map(r => [
      r.merek, r.model, r.tahun, r.kategori, r.bahan_bakar, r.kode_mesin,
      r.kapasitas_cc, r.tipe_transmisi, r.detail_transmisi, r.viskositas_oli,
      r.standar_oli, r.kapasitas_oli, r.oli_transmisi, r.tipe_coolant, r.kapasitas_coolant,
      r.tipe_power_steering, r.fluida_power_steering, r.tipe_sistem_rem, r.minyak_rem,
      r.ukuran_ban, r.merek_ban_oem, r.tekanan_ban,
      r.tipe_aki, r.merek_aki_oem, r.baterai_traksi, r.rekomendasi_aftermarket
    ].map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(','));

    const csv = [header, ...csvRows].join('\r\n');
    const bom = '\uFEFF'; // UTF-8 BOM agar Excel tidak salah baca

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="spesifikasi-kendaraan.csv"');
    res.send(bom + csv);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/kendaraan — tambah data (admin)
// ─────────────────────────────────────────────────────────────────────────────
app.post('/api/kendaraan', requireAdmin, async (req, res) => {
  const {
    merek, model, tahun, kategori, bahan_bakar, kode_mesin,
    kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli,
    standar_oli, kapasitas_oli, oli_transmisi,
    tipe_coolant, kapasitas_coolant,
    tipe_power_steering, fluida_power_steering,
    tipe_sistem_rem, minyak_rem,
    ukuran_ban, merek_ban_oem, tekanan_ban,
    tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket
  } = req.body;

  if (!merek || !model) {
    return res.status(400).json({ error: 'Field merek dan model wajib diisi.' });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO kendaraan
         (merek, model, tahun, kategori, bahan_bakar, kode_mesin,
          kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli,
          standar_oli, kapasitas_oli, oli_transmisi,
          tipe_coolant, kapasitas_coolant,
          tipe_power_steering, fluida_power_steering,
          tipe_sistem_rem, minyak_rem, ukuran_ban, merek_ban_oem, tekanan_ban,
          tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26)
       RETURNING *`,
      [merek, model, tahun, kategori, bahan_bakar, kode_mesin,
       kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli,
       standar_oli, kapasitas_oli, oli_transmisi,
       tipe_coolant, kapasitas_coolant,
       tipe_power_steering, fluida_power_steering,
       tipe_sistem_rem, minyak_rem, ukuran_ban, merek_ban_oem, tekanan_ban,
       tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// PUT /api/kendaraan/:id — edit data (admin)
// ─────────────────────────────────────────────────────────────────────────────
app.put('/api/kendaraan/:id', requireAdmin, async (req, res) => {
  const {
    merek, model, tahun, kategori, bahan_bakar, kode_mesin,
    kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli,
    standar_oli, kapasitas_oli, oli_transmisi,
    tipe_coolant, kapasitas_coolant,
    tipe_power_steering, fluida_power_steering,
    tipe_sistem_rem, minyak_rem,
    ukuran_ban, merek_ban_oem, tekanan_ban,
    tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket
  } = req.body;

  try {
    const { rows } = await pool.query(
      `UPDATE kendaraan SET
         merek=$1, model=$2, tahun=$3, kategori=$4, bahan_bakar=$5,
         kode_mesin=$6, kapasitas_cc=$7, tipe_transmisi=$8,
         detail_transmisi=$9, viskositas_oli=$10, standar_oli=$11,
         kapasitas_oli=$12, oli_transmisi=$13,
         tipe_coolant=$14, kapasitas_coolant=$15,
         tipe_power_steering=$16, fluida_power_steering=$17,
         tipe_sistem_rem=$18, minyak_rem=$19,
         ukuran_ban=$20, merek_ban_oem=$21, tekanan_ban=$22,
         tipe_aki=$23, merek_aki_oem=$24, baterai_traksi=$25, rekomendasi_aftermarket=$26,
         updated_at=NOW()
       WHERE id=$27
       RETURNING *`,
      [merek, model, tahun, kategori, bahan_bakar, kode_mesin,
       kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli,
       standar_oli, kapasitas_oli, oli_transmisi,
       tipe_coolant, kapasitas_coolant,
       tipe_power_steering, fluida_power_steering,
       tipe_sistem_rem, minyak_rem,
       ukuran_ban, merek_ban_oem, tekanan_ban,
       tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket,
       req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /api/kendaraan/:id — hapus data (admin)
// ─────────────────────────────────────────────────────────────────────────────
app.delete('/api/kendaraan/:id', requireAdmin, async (req, res) => {
  try {
    const { rowCount } = await pool.query(
      `DELETE FROM kendaraan WHERE id = $1`,
      [req.params.id]
    );
    if (!rowCount) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    res.json({ message: 'Data berhasil dihapus.' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/kendaraan/:id/differential — daftar gardan satu kendaraan
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/kendaraan/:id/differential', requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM kendaraan_differential
       WHERE kendaraan_id = $1
       ORDER BY CASE posisi
         WHEN 'Depan' THEN 1 WHEN 'Belakang' THEN 2 WHEN 'Transfer Case' THEN 3 ELSE 4
       END, id`,
      [req.params.id]
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/differential — tambah entry gardan (admin)
// ─────────────────────────────────────────────────────────────────────────────
app.post('/api/differential', requireAdmin, async (req, res) => {
  const { kendaraan_id, posisi, jenis, spesifikasi_oli, kapasitas_oli, catatan } = req.body;
  if (!kendaraan_id || !posisi) {
    return res.status(400).json({ error: 'kendaraan_id dan posisi wajib diisi.' });
  }
  try {
    const { rows } = await pool.query(
      `INSERT INTO kendaraan_differential
         (kendaraan_id, posisi, jenis, spesifikasi_oli, kapasitas_oli, catatan)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [kendaraan_id, posisi, jenis, spesifikasi_oli, kapasitas_oli, catatan]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// PUT /api/differential/:id — edit entry gardan (admin)
// ─────────────────────────────────────────────────────────────────────────────
app.put('/api/differential/:id', requireAdmin, async (req, res) => {
  const { posisi, jenis, spesifikasi_oli, kapasitas_oli, catatan } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE kendaraan_differential
       SET posisi=$1, jenis=$2, spesifikasi_oli=$3, kapasitas_oli=$4, catatan=$5, updated_at=NOW()
       WHERE id=$6 RETURNING *`,
      [posisi, jenis, spesifikasi_oli, kapasitas_oli, catatan, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /api/differential/:id — hapus entry gardan (admin)
// ─────────────────────────────────────────────────────────────────────────────
app.delete('/api/differential/:id', requireAdmin, async (req, res) => {
  try {
    const { rowCount } = await pool.query(
      `DELETE FROM kendaraan_differential WHERE id = $1`,
      [req.params.id]
    );
    if (!rowCount) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    res.json({ message: 'Data gardan berhasil dihapus.' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// OTAK AI — PENGATURAN AI & GROUNDED RESEARCH ENGINE (ADMIN)
// ─────────────────────────────────────────────────────────────────────────────
async function getSavedAiConfig() {
  const { rows } = await pool.query(
    'SELECT provider, base_url, api_key, model, enable_grounding, updated_at FROM ai_settings WHERE id = 1'
  );
  if (!rows.length) {
    return {
      provider: 'gemini',
      base_url: aiEngine.PROVIDER_PRESETS.gemini.base_url,
      api_key: '',
      model: aiEngine.PROVIDER_PRESETS.gemini.default_model,
      enable_grounding: true,
      updated_at: null
    };
  }
  return rows[0];
}

app.get('/api/ai/presets', (_req, res) => {
  res.json(aiEngine.PROVIDER_PRESETS);
});

app.get('/api/ai/settings', requireAdmin, async (_req, res) => {
  try {
    const cfg = await getSavedAiConfig();
    res.json({
      provider: cfg.provider,
      base_url: cfg.base_url,
      model: cfg.model,
      enable_grounding: cfg.enable_grounding,
      has_api_key: Boolean(cfg.api_key && cfg.api_key.trim()),
      api_key_masked: aiEngine.maskApiKey(cfg.api_key),
      updated_at: cfg.updated_at
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/ai/settings', requireAdmin, async (req, res) => {
  try {
    const existing = await getSavedAiConfig();
    const provider = String(req.body.provider || existing.provider || 'gemini').toLowerCase().trim();
    const preset   = aiEngine.PROVIDER_PRESETS[provider] || aiEngine.PROVIDER_PRESETS.custom;
    const base_url = String(req.body.base_url || preset.base_url || '').trim();
    const model    = String(req.body.model || preset.default_model || '').trim();
    const enable_grounding = req.body.enable_grounding !== undefined
      ? Boolean(req.body.enable_grounding)
      : existing.enable_grounding;

    // Hanya timpa API key jika admin memasukkan key baru yang tidak kosong
    const incomingKey = typeof req.body.api_key === 'string' ? req.body.api_key.trim() : '';
    const api_key = incomingKey ? incomingKey : existing.api_key;

    await pool.query(
      `INSERT INTO ai_settings (id, provider, base_url, api_key, model, enable_grounding, updated_at)
       VALUES (1, $1, $2, $3, $4, $5, NOW())
       ON CONFLICT (id) DO UPDATE SET
         provider = EXCLUDED.provider,
         base_url = EXCLUDED.base_url,
         api_key = EXCLUDED.api_key,
         model = EXCLUDED.model,
         enable_grounding = EXCLUDED.enable_grounding,
         updated_at = NOW()`,
      [provider, base_url, api_key, model, enable_grounding]
    );

    res.json({
      message: 'Pengaturan AI berhasil disimpan.',
      provider,
      base_url,
      model,
      enable_grounding,
      has_api_key: Boolean(api_key),
      api_key_masked: aiEngine.maskApiKey(api_key)
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/ai/models', requireAdmin, async (req, res) => {
  try {
    const saved = await getSavedAiConfig();
    const cfg = {
      provider: req.body.provider || saved.provider,
      base_url: req.body.base_url || saved.base_url,
      api_key:  (req.body.api_key && req.body.api_key.trim()) ? req.body.api_key.trim() : saved.api_key
    };
    const result = await aiEngine.fetchProviderModels(cfg);
    res.json(result);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/ai/test', requireAdmin, async (req, res) => {
  try {
    const saved = await getSavedAiConfig();
    const cfg = {
      provider: req.body.provider || saved.provider,
      base_url: req.body.base_url || saved.base_url,
      model:    req.body.model || saved.model,
      api_key:  (req.body.api_key && req.body.api_key.trim()) ? req.body.api_key.trim() : saved.api_key,
      enable_grounding: req.body.enable_grounding !== undefined ? Boolean(req.body.enable_grounding) : saved.enable_grounding
    };
    const t0 = Date.now();
    const r = await aiEngine.callAI(cfg, {
      systemPrompt: 'Balas singkat dalam bahasa Indonesia.',
      userPrompt: 'Sebutkan 1 mobil listrik terbaru yang populer di Indonesia saat ini dalam 1 kalimat singkat.',
      temperature: 0.1,
      maxTokens: 150
    });
    res.json({
      ok: true,
      latency_ms: Date.now() - t0,
      grounded: r.grounded,
      sources_count: (r.sources || []).length,
      reply: r.text.slice(0, 300)
    });
  } catch (e) {
    console.error(e);
    res.status(400).json({ ok: false, error: e.message });
  }
});

// TAHAP 1: Grounded Discovery — Scan merek & model baru yang belum ada di DB
app.post('/api/ai/discover', requireAdmin, async (req, res) => {
  try {
    const cfg = await getSavedAiConfig();
    if (!cfg.api_key || !cfg.api_key.trim()) {
      return res.status(400).json({ error: 'API Key AI belum diatur. Silakan isi dan simpan di tab Pengaturan AI.' });
    }
    const { rows } = await pool.query('SELECT merek, model, tahun FROM kendaraan ORDER BY merek, model');
    const result = await aiEngine.discoverMissingVehicles(cfg, rows, {
      focus: req.body.focus || 'all',
      maxItems: req.body.maxItems || 20
    });
    res.json(result);
  } catch (e) {
    console.error('AI Discover error:', e);
    res.status(500).json({ error: e.message });
  }
});

// TAHAP 2: Deep Grounded Enrichment & Insert setelah konfirmasi user
app.post('/api/ai/apply', requireAdmin, async (req, res) => {
  try {
    const cfg = await getSavedAiConfig();
    if (!cfg.api_key || !cfg.api_key.trim()) {
      return res.status(400).json({ error: 'API Key AI belum diatur.' });
    }
    const candidates = Array.isArray(req.body.candidates) ? req.body.candidates : [];
    if (!candidates.length) {
      return res.status(400).json({ error: 'Tidak ada kendaraan yang dipilih untuk ditambahkan.' });
    }

    // Proses dalam batch 4 kendaraan agar grounded research mendalam & akurat
    const BATCH_SIZE = 4;
    const insertedItems = [];
    const skippedItems = [];
    const errors = [];
    const allSources = [];

    for (let i = 0; i < candidates.length; i += BATCH_SIZE) {
      const batch = candidates.slice(i, i + BATCH_SIZE);
      try {
        const enrichedRes = await aiEngine.enrichVehicleBatch(cfg, batch);
        if (enrichedRes.sources) allSources.push(...enrichedRes.sources);

        for (const v of enrichedRes.vehicles) {
          // Cek duplikat sebelum insert
          const dup = await pool.query(
            'SELECT id FROM kendaraan WHERE merek ILIKE $1 AND model ILIKE $2 LIMIT 1',
            [v.merek, v.model]
          );
          if (dup.rows.length > 0) {
            skippedItems.push({ merek: v.merek, model: v.model, reason: 'Sudah ada di database' });
            continue;
          }

          const { rows } = await pool.query(
            `INSERT INTO kendaraan
               (merek, model, tahun, kategori, bahan_bakar, kode_mesin,
                kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli,
                standar_oli, kapasitas_oli, oli_transmisi,
                tipe_coolant, kapasitas_coolant,
                tipe_power_steering, fluida_power_steering,
                tipe_sistem_rem, minyak_rem, ukuran_ban, merek_ban_oem, tekanan_ban,
                tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26)
             RETURNING id, merek, model, tahun, bahan_bakar`,
            [
              v.merek, v.model, v.tahun, v.kategori, v.bahan_bakar, v.kode_mesin,
              v.kapasitas_cc, v.tipe_transmisi, v.detail_transmisi, v.viskositas_oli,
              v.standar_oli, v.kapasitas_oli, v.oli_transmisi,
              v.tipe_coolant, v.kapasitas_coolant,
              v.tipe_power_steering, v.fluida_power_steering,
              v.tipe_sistem_rem, v.minyak_rem, v.ukuran_ban, v.merek_ban_oem, v.tekanan_ban,
              v.tipe_aki, v.merek_aki_oem, v.baterai_traksi, v.rekomendasi_aftermarket
            ]
          );
          insertedItems.push(rows[0]);
        }
      } catch (batchErr) {
        console.error(`AI Apply batch ${i} error:`, batchErr);
        errors.push(`Batch ${Math.floor(i / BATCH_SIZE) + 1}: ${batchErr.message}`);
      }
    }

    res.json({
      inserted: insertedItems.length,
      skipped: skippedItems.length,
      failed: errors.length,
      inserted_items: insertedItems,
      skipped_items: skippedItems,
      errors,
      sources: allSources.slice(0, 15)
    });
  } catch (e) {
    console.error('AI Apply error:', e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// AUTHENTICATION & USER MANAGEMENT (SUPERADMIN)
// ─────────────────────────────────────────────────────────────────────────────
app.post('/api/auth/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!email || !password) {
      return res.status(400).json({ error: 'Email dan password wajib diisi.' });
    }

    const { rows } = await pool.query(
      'SELECT id, email, name, password_hash, role, is_active FROM app_users WHERE LOWER(email) = $1 LIMIT 1',
      [email]
    );
    if (!rows.length) {
      return res.status(401).json({ error: 'Email atau password salah.' });
    }
    const user = rows[0];
    if (!user.is_active) {
      return res.status(403).json({ error: 'Akun ini sedang dinonaktifkan. Hubungi Super Admin.' });
    }
    if (!auth.verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ error: 'Email atau password salah.' });
    }

    await pool.query('UPDATE app_users SET last_login = NOW() WHERE id = $1', [user.id]);
    const token = auth.signToken(user);

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (e) {
    console.error('Login error:', e);
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.get('/api/users', requireSuperAdmin, async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, email, name, role, is_active, last_login, created_at
       FROM app_users
       ORDER BY CASE role WHEN 'superadmin' THEN 1 WHEN 'admin' THEN 2 ELSE 3 END, id ASC`
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/users', requireSuperAdmin, async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const name  = String(req.body.name || '').trim();
    const password = String(req.body.password || '');
    const role  = String(req.body.role || 'user').trim().toLowerCase();

    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Format email tidak valid.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password minimal 6 karakter.' });
    }
    if (!auth.VALID_ROLES.includes(role)) {
      return res.status(400).json({ error: 'Role tidak valid. Pilih: user, admin, atau superadmin.' });
    }

    const dup = await pool.query('SELECT id FROM app_users WHERE LOWER(email) = $1 LIMIT 1', [email]);
    if (dup.rows.length > 0) {
      return res.status(409).json({ error: 'Email sudah terdaftar.' });
    }

    const passHash = auth.hashPassword(password);
    const { rows } = await pool.query(
      `INSERT INTO app_users (email, name, password_hash, role, is_active)
       VALUES ($1, $2, $3, $4, TRUE)
       RETURNING id, email, name, role, is_active, created_at`,
      [email, name || email.split('@')[0], passHash, role]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/users/:id', requireSuperAdmin, async (req, res) => {
  try {
    const targetId = parseInt(req.params.id, 10);
    const existingRes = await pool.query('SELECT * FROM app_users WHERE id = $1', [targetId]);
    if (!existingRes.rows.length) {
      return res.status(404).json({ error: 'User tidak ditemukan.' });
    }
    const existing = existingRes.rows[0];

    const name = req.body.name !== undefined ? String(req.body.name).trim() : existing.name;
    const role = req.body.role !== undefined ? String(req.body.role).trim().toLowerCase() : existing.role;
    const is_active = req.body.is_active !== undefined ? Boolean(req.body.is_active) : existing.is_active;
    const newPassword = typeof req.body.password === 'string' ? req.body.password : '';

    if (!auth.VALID_ROLES.includes(role)) {
      return res.status(400).json({ error: 'Role tidak valid.' });
    }
    if (newPassword && newPassword.length < 6) {
      return res.status(400).json({ error: 'Password baru minimal 6 karakter.' });
    }

    // Cegah menonaktifkan atau menurunkan role Super Admin terakhir
    if (existing.role === 'superadmin' && (role !== 'superadmin' || !is_active)) {
      const saCount = await pool.query(
        "SELECT COUNT(*)::int AS cnt FROM app_users WHERE role = 'superadmin' AND is_active = TRUE AND id != $1",
        [targetId]
      );
      if (saCount.rows[0].cnt < 1) {
        return res.status(400).json({ error: 'Minimal harus ada 1 Super Admin yang aktif.' });
      }
    }

    const passHash = newPassword ? auth.hashPassword(newPassword) : existing.password_hash;
    const { rows } = await pool.query(
      `UPDATE app_users
       SET name = $1, role = $2, is_active = $3, password_hash = $4, updated_at = NOW()
       WHERE id = $5
       RETURNING id, email, name, role, is_active, last_login, created_at`,
      [name, role, is_active, passHash, targetId]
    );
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/users/:id', requireSuperAdmin, async (req, res) => {
  try {
    const targetId = parseInt(req.params.id, 10);
    if (req.user.id === targetId) {
      return res.status(400).json({ error: 'Anda tidak bisa menghapus akun Anda sendiri.' });
    }
    const existingRes = await pool.query('SELECT role FROM app_users WHERE id = $1', [targetId]);
    if (!existingRes.rows.length) {
      return res.status(404).json({ error: 'User tidak ditemukan.' });
    }
    if (existingRes.rows[0].role === 'superadmin') {
      const saCount = await pool.query(
        "SELECT COUNT(*)::int AS cnt FROM app_users WHERE role = 'superadmin' AND is_active = TRUE AND id != $1",
        [targetId]
      );
      if (saCount.rows[0].cnt < 1) {
        return res.status(400).json({ error: 'Tidak bisa menghapus Super Admin terakhir.' });
      }
    }
    await pool.query('DELETE FROM app_users WHERE id = $1', [targetId]);
    res.json({ message: 'User berhasil dihapus.' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// BOA — AI CHATBOT CERDAS (DATABASE MOBENG + UMUM / GROUNDED WEB)
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/chat/boa/status', requireAuth, async (_req, res) => {
  try {
    const cfg = await getSavedAiConfig();
    res.json({
      ready: Boolean(cfg.api_key && cfg.api_key.trim()),
      provider: cfg.provider,
      model: cfg.model,
      grounded: Boolean(cfg.enable_grounding)
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/chat/boa', requireAuth, async (req, res) => {
  try {
    const { message, history } = req.body || {};
    if (!message || !String(message).trim()) {
      return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
    }
    const cfg = await getSavedAiConfig();
    if (!cfg.api_key || !cfg.api_key.trim()) {
      return res.status(400).json({
        error: 'Otak AI belum dikonfigurasi. Minta Admin/Super Admin untuk mengisi API Key di menu Otak AI terlebih dahulu.'
      });
    }
    const result = await boaChat.chatWithBOA(
      pool,
      cfg,
      String(message).trim(),
      Array.isArray(history) ? history : [],
      { email: req.user?.email || '' }
    );
    res.json(result);
  } catch (e) {
    console.error('[BOA Chat Error]', e);
    res.status(500).json({ error: e.message || 'Gagal menghubungi BOA AI.' });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// LOG PERUBAHAN DATABASE INISIATIF BOA AI (KHUSUS SUPER ADMIN)
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/ai/change-logs', requireSuperAdmin, async (req, res) => {
  try {
    const statusFilter = String(req.query.status || 'all').trim();
    const validStatuses = ['auto_applied', 'confirmed', 'reverted'];
    const whereClause = validStatuses.includes(statusFilter) ? 'WHERE status = $1' : '';
    const params = validStatuses.includes(statusFilter) ? [statusFilter] : [];

    const [logsRes, countRes] = await Promise.all([
      pool.query(
        `SELECT * FROM ai_change_logs ${whereClause} ORDER BY created_at DESC LIMIT 150`,
        params
      ),
      pool.query(`
        SELECT
          COUNT(*) FILTER (WHERE status = 'auto_applied')::int AS pending,
          COUNT(*) FILTER (WHERE status = 'confirmed')::int AS confirmed,
          COUNT(*) FILTER (WHERE status = 'reverted')::int AS reverted,
          COUNT(*)::int AS total
        FROM ai_change_logs
      `)
    ]);

    res.json({
      logs: logsRes.rows,
      counts: countRes.rows[0] || { pending: 0, confirmed: 0, reverted: 0, total: 0 }
    });
  } catch (e) {
    console.error('[AI Change Logs Error]', e);
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/ai/change-logs/:id/confirm', requireSuperAdmin, async (req, res) => {
  try {
    const logId = parseInt(req.params.id, 10);
    const { rows } = await pool.query(
      `UPDATE ai_change_logs
       SET status = 'confirmed', reviewed_by = $1, reviewed_at = NOW()
       WHERE id = $2 AND status = 'auto_applied'
       RETURNING *`,
      [req.user.email, logId]
    );
    if (!rows.length) {
      return res.status(404).json({ error: 'Log tidak ditemukan atau sudah ditinjau sebelumnya.' });
    }
    res.json({ message: 'Perubahan AI telah dikonfirmasi.', log: rows[0] });
  } catch (e) {
    console.error('[Confirm AI Log Error]', e);
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/ai/change-logs/:id/revert', requireSuperAdmin, async (req, res) => {
  const logId = parseInt(req.params.id, 10);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const logRes = await client.query('SELECT * FROM ai_change_logs WHERE id = $1 FOR UPDATE', [logId]);
    if (!logRes.rows.length) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Log perubahan tidak ditemukan.' });
    }
    const log = logRes.rows[0];
    if (log.status === 'reverted') {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Perubahan ini sudah pernah dibatalkan (rollback).' });
    }
    if (!log.kendaraan_id) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Data kendaraan terkait sudah tidak ada di database.' });
    }

    const oldVals = log.old_values && typeof log.old_values === 'object' ? log.old_values : {};
    const setClauses = [];
    const params = [];
    for (const [col, val] of Object.entries(oldVals)) {
      if (!boaChat.ALLOWED_UPDATE_FIELDS.has(col)) continue;
      params.push(val === '' ? null : val);
      setClauses.push(`${col} = $${params.length}`);
    }

    if (setClauses.length) {
      params.push(log.kendaraan_id);
      await client.query(
        `UPDATE kendaraan SET ${setClauses.join(', ')}, updated_at = NOW() WHERE id = $${params.length}`,
        params
      );
    }

    const updLog = await client.query(
      `UPDATE ai_change_logs
       SET status = 'reverted', reviewed_by = $1, reviewed_at = NOW()
       WHERE id = $2
       RETURNING *`,
      [req.user.email, logId]
    );
    await client.query('COMMIT');
    res.json({
      message: `Perubahan pada ${log.merek} ${log.model} berhasil dibatalkan (rollback ke data sebelumnya).`,
      log: updLog.rows[0]
    });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[Revert AI Log Error]', e);
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// ── SPA fallback ──────────────────────────────────────────────────────────────
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
  console.log(`📦 Database: ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`);
});
