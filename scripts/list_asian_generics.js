'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function listAsianGenerics() {
  const client = await pool.connect();
  try {
    const brands = ['TOYOTA', 'HONDA', 'DAIHATSU', 'SUZUKI', 'MITSUBISHI', 'ISUZU', 'WULING', 'NISSAN', 'HYUNDAI', 'KIA', 'MAZDA', 'CHERY', 'DFSK'];
    const res = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli, tipe_transmisi, oli_transmisi
      FROM kendaraan 
      WHERE UPPER(merek) = ANY($1::text[])
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' OR kapasitas_oli ILIKE '%6.0 - 8.0 L%')
      ORDER BY merek, model
    `, [brands]);

    console.log(`Total data generik merek Asia/Jepang (Tahap 2): ${res.rows.length} baris\n`);
    res.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} | ${r.model} | ${r.tahun} | ${r.bahan_bakar}`);
    });
  } finally {
    client.release();
    await pool.end();
  }
}

listAsianGenerics().catch(console.error);
