'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');
const fs   = require('fs');
const path = require('path');

async function runSQL() {
  const client = await pool.connect();
  try {
    const sql = fs.readFileSync(path.join(__dirname, '../sql/028_fix_ev_hybrid_data.sql'), 'utf8');
    console.log('Menjalankan 028_fix_ev_hybrid_data.sql...');
    await client.query(sql);
    console.log('✅ SQL berhasil dijalankan!\n');

    // Verifikasi
    const placeholders = await client.query(`SELECT COUNT(*) FROM kendaraan WHERE model IN ('Kategori','TOTAL')`);
    console.log(`Sisa placeholder rows: ${placeholders.rows[0].count} (harus 0)`);

    const bevWrongFuel = await client.query(`
      SELECT COUNT(*) FROM kendaraan
      WHERE (bahan_bakar ILIKE '%listrik%' OR bahan_bakar ILIKE '%BEV%')
        AND viskositas_oli NOT ILIKE '%Tidak Ada%'
    `);
    console.log(`BEV masih ada oli mesin: ${bevWrongFuel.rows[0].count} (harus 0)`);

    const aionCheck = await client.query(`
      SELECT id, merek, model, bahan_bakar, viskositas_oli, kapasitas_oli, kode_mesin
      FROM kendaraan WHERE merek ILIKE '%AION%' ORDER BY model
    `);
    console.log(`\nAION records (${aionCheck.rows.length}):`);
    aionCheck.rows.forEach(r => {
      console.log(`  ID:${r.id} | ${r.model}`);
      console.log(`    bahan_bakar: ${r.bahan_bakar}`);
      console.log(`    visk_oli: ${r.viskositas_oli}`);
      console.log(`    kap_oli: ${r.kapasitas_oli}`);
    });

    const bevCheck = await client.query(`
      SELECT merek, COUNT(*) as total
      FROM kendaraan
      WHERE bahan_bakar ILIKE '%listrik%' OR bahan_bakar ILIKE '%BEV%'
      GROUP BY merek ORDER BY merek
    `);
    console.log(`\nSemua merek BEV setelah fix:`);
    bevCheck.rows.forEach(r => console.log(`  ${r.merek}: ${r.total} model`));

    const hybridCheck = await client.query(`
      SELECT COUNT(*) as total FROM kendaraan
      WHERE bahan_bakar ILIKE '%Hybrid%'
    `);
    console.log(`\nTotal kendaraan Hybrid: ${hybridCheck.rows[0].total}`);

  } catch(err) {
    console.error('❌ ERROR:', err.message);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

runSQL().catch(err => {
  console.error('Fatal:', err.message);
  process.exit(1);
});
