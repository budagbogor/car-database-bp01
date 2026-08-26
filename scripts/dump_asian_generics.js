'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function dumpAsianGenerics() {
  const client = await pool.connect();
  try {
    const brands = ['TOYOTA', 'HONDA', 'DAIHATSU', 'SUZUKI', 'MITSUBISHI', 'ISUZU', 'WULING', 'NISSAN', 'HYUNDAI', 'KIA', 'MAZDA', 'CHERY', 'DFSK', 'PROTON', 'DATSUN', 'BAIC', 'GEELY', 'GWM', 'LEXUS'];
    const res = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kategori, tipe_transmisi
      FROM kendaraan 
      WHERE UPPER(merek) = ANY($1::text[])
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' OR kapasitas_oli ILIKE '%6.0 - 8.0 L%')
      ORDER BY merek, model
    `, [brands]);

    console.log(`Jumlah model yang perlu diperbaiki di Tahap 2: ${res.rows.length}`);
    const byBrand = {};
    res.rows.forEach(r => {
      byBrand[r.merek] = byBrand[r.merek] || [];
      byBrand[r.merek].push({ id: r.id, model: r.model, tahun: r.tahun, bahan_bakar: r.bahan_bakar });
    });
    for (const [b, cars] of Object.entries(byBrand)) {
      console.log(`\n=== ${b} (${cars.length}) ===`);
      cars.forEach(c => console.log(`  [ID:${c.id}] ${c.model} | ${c.tahun} | ${c.bahan_bakar}`));
    }
  } finally {
    client.release();
    await pool.end();
  }
}

dumpAsianGenerics().catch(console.error);
