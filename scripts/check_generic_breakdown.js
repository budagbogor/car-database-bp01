'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function detailedCheck() {
  const client = await pool.connect();
  try {
    // Cek merek mana saja yang banyak data template generik
    const res = await client.query(`
      SELECT merek, 
             COUNT(*) as total,
             COUNT(CASE WHEN kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' THEN 1 END) as generic_count,
             COUNT(CASE WHEN NOT (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%') THEN 1 END) as accurate_count
      FROM kendaraan
      WHERE bahan_bakar ILIKE '%bensin%' OR bahan_bakar ILIKE '%diesel%'
      GROUP BY merek
      ORDER BY generic_count DESC
    `);
    console.log('Merek dengan jumlah data template generik vs data spesifik:');
    res.rows.forEach(r => {
      console.log(`- ${r.merek.padEnd(15)} : ${r.total} total (Spesifik: ${r.accurate_count}, Template/Generik: ${r.generic_count})`);
    });

  } finally {
    client.release();
    await pool.end();
  }
}
detailedCheck().catch(console.error);
