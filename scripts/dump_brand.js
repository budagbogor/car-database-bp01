'use strict';
require('dotenv').config();
const pool = require('../db');
const brand = process.argv[2] || 'NISSAN';
(async () => {
  const { rows } = await pool.query(
    `SELECT id, model, tahun, kategori, bahan_bakar, kode_mesin, kapasitas_cc, tipe_transmisi, detail_transmisi
     FROM kendaraan WHERE merek ILIKE $1 ORDER BY model`, [brand]);
  rows.forEach(r => console.log(`${r.id}|${r.model}|${r.tahun}|${r.kategori}|${r.bahan_bakar}|${r.kode_mesin}|${r.kapasitas_cc}|${r.tipe_transmisi}`));
  await pool.end();
})();
