'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');
const fs   = require('fs');
const path = require('path');

async function run() {
  const client = await pool.connect();
  try {
    const sql = fs.readFileSync(path.join(__dirname, '../sql/029_standardize_bev_oil_text.sql'), 'utf8');
    const result = await client.query(sql);
    console.log('✅ Standardisasi selesai!');

    // Verifikasi akhir
    const bevWrong = await client.query(`
      SELECT COUNT(*) FROM kendaraan
      WHERE (bahan_bakar ILIKE '%listrik%' OR bahan_bakar ILIKE '%BEV%')
        AND bahan_bakar NOT ILIKE '%bensin%'
        AND bahan_bakar NOT ILIKE '%hybrid%'
        AND viskositas_oli NOT ILIKE '%Tidak Ada%'
        AND viskositas_oli NOT ILIKE '%Tidak Berlaku%'
        AND viskositas_oli NOT ILIKE '%tidak menggunakan%'
    `);
    console.log(`\nBEV masih ada oli mesin (harus 0): ${bevWrong.rows[0].count}`);

    // Hitung total fix
    const stats = await client.query(`
      SELECT 
        (SELECT COUNT(*) FROM kendaraan WHERE bahan_bakar ILIKE '%listrik%') as total_bev,
        (SELECT COUNT(*) FROM kendaraan WHERE bahan_bakar ILIKE '%hybrid%') as total_hybrid,
        (SELECT COUNT(*) FROM kendaraan WHERE bahan_bakar ILIKE '%bensin%') as total_bensin,
        (SELECT COUNT(*) FROM kendaraan WHERE bahan_bakar ILIKE '%diesel%') as total_diesel
    `);
    const s = stats.rows[0];
    console.log(`\n📊 Statistik database setelah fix:`);
    console.log(`  Total BEV     : ${s.total_bev}`);
    console.log(`  Total Hybrid  : ${s.total_hybrid}`);
    console.log(`  Total Bensin  : ${s.total_bensin}`);
    console.log(`  Total Diesel  : ${s.total_diesel}`);

    // Sample verifikasi AION, BYD, Wuling
    const sample = await client.query(`
      SELECT merek, model, bahan_bakar, viskositas_oli, kapasitas_oli
      FROM kendaraan
      WHERE merek IN ('AION','BYD','WULING') AND (bahan_bakar ILIKE '%listrik%')
      ORDER BY merek, model LIMIT 10
    `);
    console.log(`\n✅ Sample verifikasi AION/BYD/Wuling BEV:`);
    sample.rows.forEach(r => {
      console.log(`  ${r.merek} ${r.model}: ${r.viskositas_oli?.substring(0,60)}`);
    });

  } finally {
    client.release();
    await pool.end();
  }
}
run().catch(console.error);
