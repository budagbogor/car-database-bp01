'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function audit() {
  const client = await pool.connect();
  try {
    // 1. Semua kendaraan dengan bahan_bakar = hybrid atau listrik
    const { rows } = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kategori,
             kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli, standar_oli,
             tipe_transmisi, detail_transmisi, oli_transmisi
      FROM kendaraan
      WHERE bahan_bakar IN ('hybrid','listrik','Hybrid','Listrik','EV','BEV','PHEV','HEV')
         OR kategori ILIKE '%hybrid%'
         OR kategori ILIKE '%listrik%'
         OR kategori ILIKE '%electric%'
         OR kategori ILIKE '%EV%'
         OR merek ILIKE '%AION%'
         OR merek ILIKE '%BYD%'
         OR merek ILIKE '%Wuling%'
         OR model ILIKE '%hybrid%'
         OR model ILIKE '%electric%'
         OR model ILIKE '%EV%'
         OR model ILIKE '%PHEV%'
      ORDER BY merek, model, tahun
    `);

    console.log(`\nTotal kendaraan hybrid/EV ditemukan: ${rows.length}\n`);
    console.log('='.repeat(100));

    const issues = [];

    for (const r of rows) {
      const problems = [];

      // Cek: kendaraan listrik murni (BEV) tapi ada data oli mesin
      const isFullEV = r.bahan_bakar?.toLowerCase() === 'listrik'
        || r.kategori?.toLowerCase().includes('listrik')
        || r.kategori?.toLowerCase().includes('bev')
        || r.model?.toLowerCase().includes('bev');

      if (isFullEV) {
        if (r.viskositas_oli && !['N/A','Tidak Ada','–','-',''].includes(r.viskositas_oli?.trim())) {
          problems.push(`❌ EV tapi ada viskositas_oli: "${r.viskositas_oli}"`);
        }
        if (r.kapasitas_oli && !['N/A','Tidak Ada','–','-','0',''].includes(r.kapasitas_oli?.trim())) {
          problems.push(`❌ EV tapi ada kapasitas_oli: "${r.kapasitas_oli}"`);
        }
        if (r.kode_mesin && !['N/A','Tidak Ada','–','-','Electric Motor','Motor Listrik',''].includes(r.kode_mesin?.trim())) {
          problems.push(`⚠️  EV tapi kode_mesin: "${r.kode_mesin}" (harusnya motor listrik)`);
        }
        if (r.kapasitas_cc && !['N/A','Tidak Ada','–','-','0',''].includes(r.kapasitas_cc?.trim())) {
          problems.push(`❌ EV tapi ada kapasitas_cc: "${r.kapasitas_cc}"`);
        }
      }

      // Cek: hybrid tapi tidak ada info oli mesin (ICE tetap butuh oli)
      const isHybrid = r.bahan_bakar?.toLowerCase() === 'hybrid'
        || r.kategori?.toLowerCase().includes('hybrid');

      if (isHybrid) {
        if (!r.viskositas_oli || ['N/A','Tidak Ada','–','-',''].includes(r.viskositas_oli?.trim())) {
          problems.push(`⚠️  Hybrid tapi viskositas_oli kosong`);
        }
        if (!r.kapasitas_oli || ['N/A','Tidak Ada','–','-',''].includes(r.kapasitas_oli?.trim())) {
          problems.push(`⚠️  Hybrid tapi kapasitas_oli kosong`);
        }
      }

      // Log semua
      const status = problems.length > 0 ? '🔴 MASALAH' : '✅ OK';
      console.log(`[${status}] ID:${r.id} | ${r.merek} ${r.model} ${r.tahun||''}`);
      console.log(`       bahan_bakar: ${r.bahan_bakar} | kategori: ${r.kategori}`);
      console.log(`       kode_mesin: ${r.kode_mesin} | cc: ${r.kapasitas_cc}`);
      console.log(`       oli: ${r.viskositas_oli} | cap: ${r.kapasitas_oli} | std: ${r.standar_oli}`);
      console.log(`       transmisi: ${r.tipe_transmisi} | ${r.detail_transmisi}`);
      if (problems.length > 0) {
        problems.forEach(p => console.log(`       ${p}`));
        issues.push({ ...r, problems });
      }
      console.log('-'.repeat(100));
    }

    console.log(`\n${'='.repeat(100)}`);
    console.log(`RINGKASAN: ${issues.length} dari ${rows.length} kendaraan perlu diperbaiki`);
    console.log('='.repeat(100));

    if (issues.length > 0) {
      console.log('\nDaftar ID yang bermasalah:');
      issues.forEach(i => {
        console.log(`  ID ${i.id}: ${i.merek} ${i.model} ${i.tahun}`);
        i.problems.forEach(p => console.log(`    → ${p}`));
      });
    }

  } finally {
    client.release();
    await pool.end();
  }
}

audit().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
