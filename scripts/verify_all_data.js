'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function verifyAllData() {
  const client = await pool.connect();
  try {
    console.log('=== VERIFIKASI AKHIR DATABASE MOBENG ===\n');

    // 1. Cek apakah masih ada kode mesin generik
    const genericEngine = await client.query(`
      SELECT id, merek, model, kode_mesin, kapasitas_cc, kapasitas_oli
      FROM kendaraan
      WHERE kode_mesin ILIKE '%Bervariasi sesuai generasi%'
         OR kode_mesin ILIKE '%Mesin Diesel Turbo Common Rail (CRDi / D-4D%'
         OR kapasitas_cc ILIKE '%Cek kode mesin untuk akurasi%'
         OR kapasitas_oli ILIKE '%Cek buku manual — 3-8 L%'
         OR kapasitas_oli ILIKE '%6.0 - 8.0 L (Drain + Filter, sesuai tipe)%'
    `);
    console.log(`📌 Sisa record dengan template generik: ${genericEngine.rows.length} (Harus 0)`);
    if (genericEngine.rows.length > 0) {
      genericEngine.rows.forEach(r => console.log('  ', JSON.stringify(r)));
    }

    // 2. Cek apakah masih ada baris placeholder
    const placeholders = await client.query(`
      SELECT id, merek, model FROM kendaraan
      WHERE model ILIKE 'Seri %' OR model ILIKE 'Sub-merek %' OR model IN ('Kategori', 'TOTAL', 'Total')
    `);
    console.log(`📌 Sisa baris placeholder: ${placeholders.rows.length} (Harus 0)`);

    // 3. Statistik akhir
    const stats = await client.query(`
      SELECT 
        COUNT(*) as total_kendaraan,
        COUNT(CASE WHEN bahan_bakar ILIKE '%bensin%' THEN 1 END) as bensin,
        COUNT(CASE WHEN bahan_bakar ILIKE '%diesel%' THEN 1 END) as diesel,
        COUNT(CASE WHEN bahan_bakar ILIKE '%hybrid%' THEN 1 END) as hybrid,
        COUNT(CASE WHEN bahan_bakar ILIKE '%listrik%' THEN 1 END) as listrik
      FROM kendaraan
    `);
    console.log('\n📊 Statistik Akhir Database:');
    console.table(stats.rows);

    // 4. Sample verifikasi beberapa kendaraan kunci
    const sample = await client.query(`
      SELECT id, merek, model, bahan_bakar, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli, tipe_transmisi
      FROM kendaraan
      WHERE id IN (7562, 7567, 6707, 6720, 6719, 6766, 7092)
      ORDER BY id
    `);
    console.log('\n🔍 Sample Data Kunci yang Diperbaiki:');
    console.table(sample.rows);

  } finally {
    client.release();
    await pool.end();
  }
}

verifyAllData().catch(console.error);
