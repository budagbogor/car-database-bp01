'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function checkRemaining() {
  const client = await pool.connect();
  try {
    const { rows } = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, viskositas_oli, kapasitas_oli, kode_mesin, kategori
      FROM kendaraan
      WHERE (bahan_bakar ILIKE '%listrik%' OR bahan_bakar ILIKE '%BEV%')
        AND viskositas_oli NOT ILIKE '%Tidak Ada%'
      ORDER BY merek, model
    `);
    console.log(`Total BEV masih salah: ${rows.length}\n`);
    rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} | ${r.model}`);
      console.log(`  bahan_bakar: ${r.bahan_bakar}`);
      console.log(`  viskositas_oli: ${r.viskositas_oli}`);
      console.log(`  kategori: ${r.kategori}`);
      console.log('---');
    });
  } finally {
    client.release();
    await pool.end();
  }
}
checkRemaining().catch(console.error);
