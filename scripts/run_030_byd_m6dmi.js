'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');
const fs   = require('fs');
const path = require('path');

async function run() {
  const client = await pool.connect();
  try {
    const sql = fs.readFileSync(path.join(__dirname, '../sql/030_fix_byd_m6_dm_i.sql'), 'utf8');
    const result = await client.query(sql);
    console.log('✅ SQL 030 berhasil dijalankan!');

    // Tampilkan hasil verifikasi
    const check = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kategori,
             kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli,
             tipe_transmisi, oli_transmisi
      FROM kendaraan WHERE id = 7092
    `);
    const r = check.rows[0];
    console.log('\n📋 Data BYD M6 DM-i setelah fix:');
    console.log(`  Model       : ${r.model}`);
    console.log(`  Tahun       : ${r.tahun}`);
    console.log(`  bahan_bakar : ${r.bahan_bakar}`);
    console.log(`  kategori    : ${r.kategori}`);
    console.log(`  kode_mesin  : ${r.kode_mesin}`);
    console.log(`  kapasitas_cc: ${r.kapasitas_cc}`);
    console.log(`  visk_oli    : ${r.viskositas_oli}`);
    console.log(`  kap_oli     : ${r.kapasitas_oli}`);
    console.log(`  transmisi   : ${r.tipe_transmisi}`);
    console.log(`  oli_trans   : ${r.oli_transmisi}`);
  } finally {
    client.release();
    await pool.end();
  }
}
run().catch(console.error);
