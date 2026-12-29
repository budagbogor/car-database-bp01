'use strict';
require('dotenv').config();
const pool = require('../db');

// Daftar ID duplikat terverifikasi (semua memiliki diff_count = 0 dan sudah
// memiliki entri utama yang lebih akurat / lengkap di tabel kendaraan).
const DUPLICATE_IDS = [
  // MAZDA (12 duplikat)
  6961, // Mazda RX-7 (identik dengan 6962 RX-7 1992-2002 FD3S)
  6965, // Mazda New BT-50 (identik dengan 6964 Mazda BT-50 2012-2020)
  6953, // Mazda CX-30 (generic 2010-Sekarang, duplikat dari 6425 CX-30 DM 2.0L)
  6358, // CX-30 (duplikat dari 6425 CX-30 DM 2.0L)
  6958, // Mazda Biante (generic, duplikat dari 6428 Biante CC 2.0L)
  6948, // Mazda CX-3 (generic, duplikat dari 6258 CX-3 DK)
  6949, // Mazda CX-5 (generic, duplikat dari 6257 CX-5 KE/KF)
  6951, // Mazda CX-8 (generic, duplikat dari 6259 CX-8 KG)
  6952, // Mazda CX-9 (generic, duplikat dari 6426 CX-9 TC)
  6936, // Mazda 2 (generic, duplikat dari 6254 Mazda 2 DJ)
  6938, // Mazda 3 (generic, duplikat dari 6256 Mazda 3 BM/BP)
  6941, // Mazda 6 (generic, duplikat dari 6260 Mazda 6 GJ/GL)

  // BYD (3 duplikat)
  7093, // BYD Atto 3 (identik dengan 6370 Atto 3)
  7090, // BYD Dolphin (identik dengan 6371 Dolphin)
  7095, // BYD Seal (identik dengan 6372 Seal)

  // BMW (1 duplikat)
  7038, // M2 Coupe (identik dengan 7037 M2 Coupe G87)

  // HYUNDAI (3 duplikat)
  6904, // All New SantaFe (identik dengan 6908 SantaFe)
  6905, // All New SantaFe Diesel (identik dengan 6909 SantaFe Diesel)
  6906, // Ioniq 5 (generic, duplikat dari 6433 & 6434 Ioniq 5)

  // HONDA (3 duplikat generic placeholder)
  6791, // City (Belum terverifikasi)
  6793, // Civic (Belum terverifikasi)
  6797, // Jazz (Belum terverifikasi)

  // CHERY (1 duplikat)
  6363, // Omoda E5 (kurang lengkap vs 7106 Omoda E5 / C5 EV)

  // MG (1 duplikat)
  7394, // MG 4 EV (generic, identik dengan 6368 4 EV)

  // MITSUBISHI (2 duplikat)
  6820, // All New Pajero (generic duplikat 6824)
  6225, // Xpander / Xpander Cross (overlap dengan 6224 Xpander & 6825 Xpander Cross)

  // NISSAN (1 duplikat)
  6848, // Livina (generic, duplikat dari 6618/6619/6240)

  // RENAULT (1 duplikat)
  7472, // Megane RS (Belum terverifikasi, duplikat dari 6404 Megane R.S. Gen 3)

  // SUZUKI (8 duplikat)
  6870, // New Grand Vitara (duplikat dari 6217 Grand Vitara)
  6877, // New APV Arena Luxury (identik dengan 6876 APV Arena Luxury)
  6883, // Carry Pick Up (Belum terverifikasi, duplikat dari 6881 All New Carry Pick Up)
  6861, // Aerio (Belum terverifikasi, duplikat dari 6222 Aerio / Baleno lama)
  6862, // Fronx (Belum terverifikasi, duplikat dari varian Fronx spesifik)
  6869, // Jimny (Sierra) (Belum terverifikasi, duplikat dari 6212 Jimny)
  6856, // Karimun Estilo (generic, duplikat dari 6206 Karimun Estilo / Wagon R)
  6872, // Vitara (Belum terverifikasi, duplikat dari 6223 Vitara / New Vitara)

  // TOYOTA (5 duplikat)
  6731, // Grand New Avanza (identik dengan 6729 All New Avanza 2011-2015)
  6769, // All New Rush (duplikat dari 6134 Rush 2018-sekarang)
  6710, // C-HR Hybrid (generic, duplikat dari 6345 C-HR Hybrid)
  6709, // Yaris Cross (Bensin 1.5 G / S) (duplikat dari 6435 & 6437)
  6753, // Voxy (2.0 / All New Voxy M20A) (duplikat dari 6336 Gen 3 & 6337 Gen 4)

  // VOLKSWAGEN (1 duplikat)
  7551, // Passat (Belum terverifikasi, duplikat dari 6304 Passat)

  // WULING (2 duplikat)
  7560, // Air ev (generic, duplikat dari 6346 Air EV)
  7561, // BinguoEV (generic, duplikat dari 6347 BinguoEV)

  // CHEVROLET (1 duplikat)
  6974  // Trailblazer (duplikat dari 6325 Trailblazer / Colorado yang punya 3 diff)
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Pastikan tidak ada record differential yang terhapus
    const diffCheck = await client.query(
      'SELECT kendaraan_id, COUNT(*)::int AS cnt FROM kendaraan_differential WHERE kendaraan_id = ANY($1::int[]) GROUP BY kendaraan_id',
      [DUPLICATE_IDS]
    );
    if (diffCheck.rows.length > 0) {
      throw new Error('Abort: ditemukan record differential pada ID duplikat: ' + JSON.stringify(diffCheck.rows));
    }

    const del = await client.query(
      'DELETE FROM kendaraan WHERE id = ANY($1::int[]) RETURNING id, merek, model',
      [DUPLICATE_IDS]
    );

    const cnt = await client.query('SELECT COUNT(*)::int AS total, COUNT(DISTINCT merek)::int AS brands FROM kendaraan');

    await client.query('COMMIT');
    console.log(`✅ Berhasil menghapus ${del.rowCount} baris duplikat!`);
    console.log(`📦 Total kendaraan sekarang: ${cnt.rows[0].total} (${cnt.rows[0].brands} merek)`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Error:', err.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

main();
