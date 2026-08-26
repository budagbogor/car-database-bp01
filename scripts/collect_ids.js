'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function getAllIds() {
  const client = await pool.connect();
  try {
    // 1. Placeholder IDs
    const ph = await client.query(`SELECT id, merek, model FROM kendaraan WHERE model IN ('Kategori','TOTAL') ORDER BY merek, model`);
    console.log('=== PLACEHOLDER IDs ===');
    const phIds = ph.rows.map(r => r.id);
    console.log(phIds.join(', '));
    ph.rows.forEach(r => console.log(`  ${r.id}: ${r.merek} - ${r.model}`));

    // 2. Pure BEV yang bahan_bakarnya salah (bensin)
    const bev = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli, tipe_transmisi, detail_transmisi, oli_transmisi
      FROM kendaraan
      WHERE model NOT IN ('Kategori','TOTAL')
        AND (
          bahan_bakar ILIKE '%listrik%'
          OR bahan_bakar ILIKE '%BEV%'
          OR (merek ILIKE '%AION%' AND model NOT IN ('Kategori','TOTAL'))
          OR (merek ILIKE '%ZEEKR%' AND model NOT IN ('Kategori','TOTAL'))
          OR (merek ILIKE '%XPENG%' AND model NOT IN ('Kategori','TOTAL'))
          OR (merek ILIKE '%NETA%' AND model NOT IN ('Kategori','TOTAL'))
          OR (merek ILIKE '%LEAPMOTOR%' AND model NOT IN ('Kategori','TOTAL'))
          OR (merek ILIKE '%VinFast%' AND model NOT IN ('Kategori','TOTAL'))
          OR (merek ILIKE '%smart%' AND model NOT IN ('Kategori','TOTAL') AND model ILIKE '%#%')
          OR (merek ILIKE '%Polytron%' AND model NOT IN ('Kategori','TOTAL'))
          OR (merek ILIKE '%Lepas%' AND model NOT IN ('Kategori','TOTAL'))
          OR (merek ILIKE '%MAXUS%' AND model ILIKE '%MIFA%')
          OR kategori ILIKE '%EV Hatchback%'
          OR kategori ILIKE '%EV SUV%'
          OR kategori ILIKE '%EV MPV%'
          OR model ILIKE '%Air EV%'
          OR model ILIKE '%BinguoEV%'
          OR model ILIKE '%Cloud EV%'
          OR model ILIKE '%EQA%'
          OR model ILIKE '%EQB%'
          OR model ILIKE '%EQE%'
          OR model ILIKE '%EQS%'
          OR (model ILIKE '%G 580%' AND merek ILIKE '%Mercedes%')
          OR (model ILIKE '%Maybach EQS%')
          OR (merek ILIKE '%MG%' AND (model ILIKE '%EV%' OR model ILIKE '%Cyberster%' OR model ILIKE '%Maxus%'))
          OR (merek ILIKE '%MINI%' AND model ILIKE '%Electric%')
          OR (merek ILIKE '%SUBARU%' AND model ILIKE '%Solterra%')
          OR (merek ILIKE '%TOYOTA%' AND (model ILIKE '%bZ4X%' OR model ILIKE '%Rangga EV%'))
          OR (merek ILIKE '%VOLKSWAGEN%' AND model ILIKE '%ID.%')
          OR (merek ILIKE '%VOLVO%' AND (model ILIKE '%EX30%' OR model ILIKE '%EX40%' OR model ILIKE '%EC40%' OR model ILIKE '%EX90%' OR model ILIKE '%ES90%'))
          OR (merek ILIKE '%RENAULT%' AND (model ILIKE '%Megane E-Tech%' OR model ILIKE '%Twizy%' OR model ILIKE '%Zoe%'))
          OR (merek ILIKE '%KIA%' AND (model ILIKE '%EV6%' OR model ILIKE '%EV9%'))
          OR (merek ILIKE '%BAIC%' AND (model ILIKE '%EV%' OR model ILIKE '%EC3%'))
          OR (merek ILIKE '%BMW%' AND (model ILIKE '%iX3%' OR model ILIKE '%i4%' OR model ILIKE '%i7%' OR model ILIKE ' iX%'))
        )
      ORDER BY merek, model
    `);
    
    console.log(`\n=== BEV IDs (${bev.rows.length}) ===`);
    bev.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} | ${r.model} | fuel:${r.bahan_bakar} | tipe_transmisi:${r.tipe_transmisi}`);
      console.log(`  oli_transmisi: ${r.oli_transmisi}`);
    });
    const bevIds = bev.rows.map(r => r.id);
    console.log('\nBEV IDs list:', bevIds.join(', '));

  } finally {
    client.release();
    await pool.end();
  }
}
getAllIds().catch(console.error);
