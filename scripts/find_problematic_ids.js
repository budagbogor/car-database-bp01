'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function findAllProblematic() {
  const client = await pool.connect();
  try {
    // 1. Cari baris 'Kategori' dan 'TOTAL' placeholder
    const placeholders = await client.query(`
      SELECT id, merek, model, bahan_bakar, kategori 
      FROM kendaraan 
      WHERE model IN ('Kategori','TOTAL')
      ORDER BY merek, model
    `);
    console.log(`\n=== PLACEHOLDER ROWS (${placeholders.rows.length} baris) ===`);
    placeholders.rows.forEach(r => console.log(`ID:${r.id} | ${r.merek} | ${r.model} | ${r.bahan_bakar}`));

    // 2. Cari kendaraan EV (listrik BEV) yang bahan_bakarnya salah (bensin/diesel)
    const evWrongFuel = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc, viskositas_oli, kapasitas_oli
      FROM kendaraan
      WHERE (
        kategori ILIKE '%EV%'
        OR kategori ILIKE '%listrik%'
        OR kategori ILIKE '%BEV%'
        OR bahan_bakar ILIKE '%listrik%'
        OR bahan_bakar ILIKE '%BEV%'
        OR merek ILIKE '%AION%'
        OR merek ILIKE '%ZEEKR%'
        OR merek ILIKE '%NIO%'
        OR (merek ILIKE '%XPENG%' AND model NOT LIKE '%Kategori%' AND model NOT LIKE '%TOTAL%')
        OR (merek ILIKE '%Neta%' AND model NOT LIKE '%Kategori%' AND model NOT LIKE '%TOTAL%')
        OR (merek ILIKE '%LEAPMOTOR%' AND model NOT LIKE '%Kategori%')
        OR (merek ILIKE '%VinFast%' AND model NOT LIKE '%Kategori%')
        OR (merek ILIKE '%smart%' AND model NOT LIKE '%Kategori%')
        OR (merek ILIKE '%Polytron%')
        OR (model ILIKE '%EV%' AND model NOT ILIKE '%SUV%')
        OR model ILIKE '%BEV%'
        OR model ILIKE '%Air EV%'
      )
      AND model NOT IN ('Kategori','TOTAL')
      AND (
        bahan_bakar ILIKE '%bensin%'
        OR bahan_bakar ILIKE '%diesel%'
        OR viskositas_oli ILIKE '%W-%'
        OR viskositas_oli ILIKE '%API S%'
        OR viskositas_oli ILIKE '%API C%'
      )
      ORDER BY merek, model
    `);
    console.log(`\n=== EV DENGAN DATA BENSIN/DIESEL SALAH (${evWrongFuel.rows.length} baris) ===`);
    evWrongFuel.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} | ${r.model} | ${r.tahun}`);
      console.log(`  bahan_bakar: ${r.bahan_bakar}`);
      console.log(`  kode_mesin: ${r.kode_mesin}`);
      console.log(`  kapasitas_cc: ${r.kapasitas_cc}`);
      console.log(`  viskositas_oli: ${r.viskositas_oli}`);
      console.log(`  kapasitas_oli: ${r.kapasitas_oli}`);
      console.log('---');
    });

    // 3. Kendaraan Hybrid yang bahan_bakarnya salah
    const hybridWrong = await client.query(`
      SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, viskositas_oli, kapasitas_oli
      FROM kendaraan
      WHERE (
        bahan_bakar ILIKE '%hybrid%'
        OR kategori ILIKE '%hybrid%'
        OR kategori ILIKE '%PHEV%'
        OR kategori ILIKE '%HEV%'
      )
      AND model NOT IN ('Kategori','TOTAL')
      AND (
        bahan_bakar ILIKE '%bensin%'  -- wrong: should be "Bensin + Listrik (Hybrid...)"
        OR viskositas_oli IS NULL
        OR viskositas_oli = ''
      )
      ORDER BY merek, model
    `);
    console.log(`\n=== HYBRID DENGAN DATA KURANG AKURAT (${hybridWrong.rows.length} baris) ===`);
    hybridWrong.rows.forEach(r => {
      console.log(`ID:${r.id} | ${r.merek} | ${r.model} | fuel: ${r.bahan_bakar} | visk: ${r.viskositas_oli}`);
    });

  } finally {
    client.release();
    await pool.end();
  }
}
findAllProblematic().catch(console.error);
