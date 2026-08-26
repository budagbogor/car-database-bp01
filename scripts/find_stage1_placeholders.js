'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function findPlaceholders() {
  const client = await pool.connect();
  try {
    const res = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kategori 
      FROM kendaraan 
      WHERE model ILIKE 'Seri %' 
         OR model ILIKE 'Sub-merek %' 
         OR model ILIKE '%template%' 
         OR model ILIKE '%semua varian%'
         OR model ILIKE 'Kategori%'
         OR model ILIKE 'TOTAL%'
         OR model ILIKE 'Daftar %'
      ORDER BY merek, model
    `);
    console.log(`Total placeholder ditemukan: ${res.rows.length}`);
    res.rows.forEach(r => console.log(`ID:${r.id} | ${r.merek} | ${r.model} | ${r.bahan_bakar}`));
  } finally {
    client.release();
    await pool.end();
  }
}

findPlaceholders().catch(console.error);
