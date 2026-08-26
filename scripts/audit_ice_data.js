'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function auditIceData() {
  const client = await pool.connect();
  try {
    console.log('=== AUDIT KENDARAAN BENSIN & DIESEL ===\n');

    // 1. Cek nilai template generik yang mencurigakan (placeholder / copy-paste template)
    const genericQueries = [
      {
        desc: 'Model dengan nama template/generik (misal Seri ..., Kategori, TOTAL, dll)',
        sql: `SELECT id, merek, model, tahun, bahan_bakar FROM kendaraan WHERE model ILIKE 'Seri %' OR model ILIKE 'Sub-merek %' OR model ILIKE '%template%' OR model ILIKE '%semua varian%' ORDER BY merek, model`
      },
      {
        desc: 'Kode mesin template generik ("Bervariasi sesuai generasi...", "Mesin Diesel Turbo...", dll)',
        sql: `SELECT id, merek, model, bahan_bakar, kode_mesin FROM kendaraan WHERE kode_mesin ILIKE '%Bervariasi sesuai generasi%' OR kode_mesin ILIKE '%Mesin Diesel Turbo Common Rail%' OR kode_mesin ILIKE '%Mesin Bensin%' ORDER BY merek, model LIMIT 25`
      },
      {
        desc: 'Kapasitas CC template generik ("Cek kode mesin...", dll)',
        sql: `SELECT id, merek, model, kapasitas_cc FROM kendaraan WHERE kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_cc ILIKE '%liter × 1000%' LIMIT 25`
      },
      {
        desc: 'Kapasitas Oli template generik ("Cek buku manual — 3-8 L...", dll)',
        sql: `SELECT id, merek, model, kapasitas_oli FROM kendaraan WHERE kapasitas_oli ILIKE '%3-8 L%' OR kapasitas_oli ILIKE '%6.0 - 8.0 L (Drain + Filter, sesuai tipe)%' LIMIT 25`
      },
      {
        desc: 'Tahun generik ("2010 – Sekarang (cek generasi spesifik)")',
        sql: `SELECT COUNT(*) as count FROM kendaraan WHERE tahun ILIKE '%2010 – Sekarang (cek generasi spesifik)%'`
      },
      {
        desc: 'Oli transmisi template generik ("ATF Dexron VI / Mercon LV — Kapasitas: 6.0-10.0 L (sesuaikan)")',
        sql: `SELECT COUNT(*) as count FROM kendaraan WHERE oli_transmisi ILIKE '%ATF Dexron VI / Mercon LV — Kapasitas: 6.0-10.0 L%'`
      }
    ];

    for (const q of genericQueries) {
      const res = await client.query(q.sql);
      console.log(`📌 ${q.desc}:`);
      if (res.rows.length > 0 && res.rows[0].count !== undefined) {
        console.log(`   Jumlah ditemukan: ${res.rows[0].count}`);
      } else {
        console.log(`   Ditemukan: ${res.rows.length} record (sample)`);
        res.rows.slice(0, 10).forEach(r => console.log('   ', JSON.stringify(r)));
      }
      console.log('');
    }

    // 2. Hitung total data bensin & diesel yang detail vs yang pakai template generik
    const summary = await client.query(`
      SELECT 
        COUNT(*) as total_rows,
        COUNT(CASE WHEN kode_mesin ILIKE '%Bervariasi%' OR kode_mesin ILIKE '%Mesin Diesel Turbo%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' THEN 1 END) as generic_template_count,
        COUNT(CASE WHEN NOT (kode_mesin ILIKE '%Bervariasi%' OR kode_mesin ILIKE '%Mesin Diesel Turbo%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%') THEN 1 END) as specific_count
      FROM kendaraan
      WHERE bahan_bakar ILIKE '%bensin%' OR bahan_bakar ILIKE '%diesel%'
    `);
    console.log('📊 Ringkasan Data Bensin & Diesel:');
    console.log(summary.rows[0]);

  } finally {
    client.release();
    await pool.end();
  }
}

auditIceData().catch(console.error);
