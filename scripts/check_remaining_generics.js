'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function checkRemainingGeneric() {
  const client = await pool.connect();
  try {
    const res = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar
      FROM kendaraan
      WHERE kode_mesin ILIKE '%Bervariasi%'
         OR kode_mesin ILIKE '%Mesin Diesel Turbo%'
         OR kapasitas_cc ILIKE '%Cek kode mesin%'
         OR kapasitas_oli ILIKE '%3-8 L%'
         OR kapasitas_oli ILIKE '%6.0 - 8.0 L%'
      ORDER BY merek, model
    `);
    console.log(`Total data dengan template generik: ${res.rows.length} record`);
    const byMerek = {};
    res.rows.forEach(r => {
      byMerek[r.merek] = (byMerek[r.merek] || 0) + 1;
    });
    console.log(byMerek);
  } finally {
    client.release();
    await pool.end();
  }
}

checkRemainingGeneric().catch(console.error);
