'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function deepAudit() {
  const client = await pool.connect();
  try {
    // Query semua data EV/Hybrid/AION/BYD/dll dengan kondisi lebih luas
    const { rows } = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kategori,
             kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli, standar_oli,
             tipe_transmisi, detail_transmisi, oli_transmisi
      FROM kendaraan
      WHERE merek ILIKE ANY(ARRAY['%AION%','%BYD%','%Wuling Air EV%','%Neta%','%ZEEKR%','%Li Auto%','%NIO%','%XPENG%','%Hyundai%','%Kia%','%BMW%','%Mercedes%','%Toyota%','%Honda%','%Lexus%'])
        AND (
          model ILIKE '%EV%'
          OR model ILIKE '%electric%'
          OR model ILIKE '%hybrid%'
          OR model ILIKE '%PHEV%'
          OR model ILIKE '%BEV%'
          OR model ILIKE '%ioniq%'
          OR model ILIKE '%bZ%'
          OR model ILIKE '%Air EV%'
          OR model ILIKE '%Atto%'
          OR model ILIKE '%Seal%'
          OR model ILIKE '%Dolphin%'
          OR kategori ILIKE '%EV%'
          OR kategori ILIKE '%listrik%'
          OR kategori ILIKE '%hybrid%'
          OR bahan_bakar ILIKE '%hybrid%'
          OR bahan_bakar ILIKE '%listrik%'
        )
      ORDER BY merek, model, tahun
    `);

    console.log(`\nData EV/Hybrid spesifik: ${rows.length} baris\n`);
    console.log('='.repeat(120));

    const evBrands = ['AION','ZEEKR','NIO','XPENG'];
    const issues = [];

    for (const r of rows) {
      // Tentukan apakah ini pure EV
      const brandIsEV = evBrands.some(b => r.merek?.toUpperCase().includes(b));
      const modelIsEV = /\bEV\b|BEV|electric|bZ|Air EV/i.test(r.model || '');
      const categoryIsEV = /EV|listrik|BEV/i.test(r.kategori || '');
      const fuelIsEV = /listrik|BEV|EV/i.test(r.bahan_bakar || '');

      const isPureEV = brandIsEV || modelIsEV || categoryIsEV || fuelIsEV;

      const fuelIsHybrid = /hybrid|PHEV|HEV/i.test(r.bahan_bakar || '') || /hybrid|PHEV/i.test(r.kategori || '');

      const problems = [];

      if (isPureEV) {
        // EV tidak boleh punya viskositas oli mesin
        const hasOilViscosity = r.viskositas_oli && !/N\/A|tidak ada|–|-|^$|tidak berlaku|no oil|none/i.test(r.viskositas_oli.trim());
        const hasOilCapacity = r.kapasitas_oli && !/N\/A|tidak ada|–|-|^$|0|none/i.test(r.kapasitas_oli.trim());
        const hasICEEngine = r.kode_mesin && !/N\/A|tidak ada|–|-|^$|motor listrik|electric motor|permanent magnet|none/i.test(r.kode_mesin.trim());
        const hasCC = r.kapasitas_cc && !/N\/A|tidak ada|–|-|^$|0|none/i.test(r.kapasitas_cc.trim());

        if (hasOilViscosity) problems.push(`❌ BEV punya viskositas_oli: "${r.viskositas_oli}"`);
        if (hasOilCapacity) problems.push(`❌ BEV punya kapasitas_oli: "${r.kapasitas_oli}"`);
        if (hasICEEngine) problems.push(`❌ BEV punya kode_mesin ICE: "${r.kode_mesin}"`);
        if (hasCC) problems.push(`❌ BEV punya kapasitas_cc ICE: "${r.kapasitas_cc}"`);
      }

      if (fuelIsHybrid) {
        const noOilViscosity = !r.viskositas_oli || /N\/A|tidak ada|–|-|^$|none/i.test(r.viskositas_oli.trim());
        const noOilCapacity = !r.kapasitas_oli || /N\/A|tidak ada|–|-|^$|0|none/i.test(r.kapasitas_oli.trim());
        if (noOilViscosity) problems.push(`⚠️  Hybrid tapi viskositas_oli kosong/N/A`);
        if (noOilCapacity) problems.push(`⚠️  Hybrid tapi kapasitas_oli kosong/N/A`);
      }

      const flag = problems.length > 0 ? '🔴' : (isPureEV ? '🟡EV' : '🟢');
      console.log(`[${flag}] ID:${String(r.id).padStart(5)} | ${r.merek.padEnd(15)} | ${(r.model||'').substring(0,40).padEnd(40)} | ${(r.tahun||'').substring(0,20)}`);
      console.log(`        bahan_bakar: ${(r.bahan_bakar||'').substring(0,50)}`);
      console.log(`        kategori   : ${r.kategori||''}`);
      console.log(`        kode_mesin : ${r.kode_mesin||''}`);
      console.log(`        kapasitas  : ${r.kapasitas_cc||''}`);
      console.log(`        visk.oli   : ${r.viskositas_oli||''}`);
      console.log(`        kap.oli    : ${r.kapasitas_oli||''}`);
      console.log(`        transmisi  : ${r.tipe_transmisi||''} | ${(r.detail_transmisi||'').substring(0,60)}`);
      if (problems.length > 0) {
        problems.forEach(p => console.log(`        ${p}`));
        issues.push({ ...r, problems, isPureEV, fuelIsHybrid });
      }
      console.log('-'.repeat(120));
    }

    console.log(`\n${'='.repeat(120)}`);
    console.log(`RINGKASAN MASALAH: ${issues.length} dari ${rows.length} kendaraan perlu diperbaiki`);
    console.log('='.repeat(120));
    if (issues.length > 0) {
      console.log('\nDETAIL MASALAH:');
      issues.forEach(i => {
        console.log(`\n  ID ${i.id}: ${i.merek} ${i.model} [${i.tahun}]`);
        console.log(`    isPureEV=${i.isPureEV} | isHybrid=${i.fuelIsHybrid}`);
        i.problems.forEach(p => console.log(`    → ${p}`));
      });
    }

  } finally {
    client.release();
    await pool.end();
  }
}

deepAudit().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
