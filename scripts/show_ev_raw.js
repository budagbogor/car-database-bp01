'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function showAll() {
  const client = await pool.connect();
  try {
    // Tampilkan SEMUA data AION
    const aion = await client.query(`SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli, standar_oli, tipe_transmisi, detail_transmisi, oli_transmisi FROM kendaraan WHERE merek ILIKE '%AION%' ORDER BY model, tahun`);
    console.log(`\n=== AION (${aion.rows.length} baris) ===`);
    aion.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} ${r.model} ${r.tahun||''}`);
      console.log(`  bahan_bakar: ${r.bahan_bakar}`);
      console.log(`  kategori: ${r.kategori}`);
      console.log(`  kode_mesin: ${r.kode_mesin}`);
      console.log(`  kapasitas_cc: ${r.kapasitas_cc}`);
      console.log(`  viskositas_oli: ${r.viskositas_oli}`);
      console.log(`  kapasitas_oli: ${r.kapasitas_oli}`);
      console.log(`  standar_oli: ${r.standar_oli}`);
      console.log(`  transmisi: ${r.tipe_transmisi} | ${r.detail_transmisi}`);
      console.log(`  oli_transmisi: ${r.oli_transmisi}`);
      console.log('---');
    });

    // Semua BYD
    const byd = await client.query(`SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli, standar_oli, tipe_transmisi, detail_transmisi FROM kendaraan WHERE merek ILIKE '%BYD%' ORDER BY model, tahun`);
    console.log(`\n=== BYD (${byd.rows.length} baris) ===`);
    byd.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} ${r.model} ${r.tahun||''}`);
      console.log(`  bahan_bakar: ${r.bahan_bakar}`);
      console.log(`  kategori: ${r.kategori}`);
      console.log(`  kode_mesin: ${r.kode_mesin}`);
      console.log(`  kapasitas_cc: ${r.kapasitas_cc}`);
      console.log(`  viskositas_oli: ${r.viskositas_oli}`);
      console.log(`  kapasitas_oli: ${r.kapasitas_oli}`);
      console.log('---');
    });

    // Wuling EV
    const wuling = await client.query(`SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli FROM kendaraan WHERE merek ILIKE '%Wuling%' AND (model ILIKE '%EV%' OR model ILIKE '%Air%' OR bahan_bakar ILIKE '%listrik%') ORDER BY model, tahun`);
    console.log(`\n=== WULING EV (${wuling.rows.length} baris) ===`);
    wuling.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} ${r.model} ${r.tahun||''} | bahan_bakar: ${r.bahan_bakar} | visk: ${r.viskositas_oli} | cap: ${r.kapasitas_oli}`);
    });

    // Toyota Hybrid
    const toyota = await client.query(`SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli FROM kendaraan WHERE merek ILIKE '%Toyota%' AND (model ILIKE '%hybrid%' OR bahan_bakar ILIKE '%hybrid%') ORDER BY model, tahun`);
    console.log(`\n=== TOYOTA HYBRID (${toyota.rows.length} baris) ===`);
    toyota.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} ${r.model} ${r.tahun||''} | bahan_bakar: ${r.bahan_bakar} | kode: ${r.kode_mesin} | cc: ${r.kapasitas_cc} | visk: ${r.viskositas_oli} | cap: ${r.kapasitas_oli}`);
    });

    // Hyundai/Kia EV
    const hyundai = await client.query(`SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli FROM kendaraan WHERE merek ILIKE '%Hyundai%' AND (model ILIKE '%ioniq%' OR model ILIKE '%EV%' OR bahan_bakar ILIKE '%listrik%' OR bahan_bakar ILIKE '%hybrid%') ORDER BY model, tahun LIMIT 30`);
    console.log(`\n=== HYUNDAI EV/HYBRID (${hyundai.rows.length} baris) ===`);
    hyundai.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} ${r.model} ${r.tahun||''} | ${r.bahan_bakar} | visk: ${r.viskositas_oli} | cap: ${r.kapasitas_oli} | kode: ${r.kode_mesin}`);
    });

    // Semua dengan bahan_bakar berisi 'hybrid' atau 'listrik'
    const allHybridEV = await client.query(`SELECT id, merek, model, tahun, bahan_bakar, kategori FROM kendaraan WHERE bahan_bakar ILIKE '%hybrid%' OR bahan_bakar ILIKE '%listrik%' ORDER BY merek, model`);
    console.log(`\n=== SEMUA bahan_bakar HYBRID/LISTRIK (${allHybridEV.rows.length} baris) ===`);
    allHybridEV.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} | ${r.model} | ${r.tahun||''} | ${r.bahan_bakar}`);
    });

  } finally {
    client.release();
    await pool.end();
  }
}

showAll().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
