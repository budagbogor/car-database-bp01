'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  // 1. Bersihkan baris sampah RINGKASAN STATISTIK
  const delRes = await pool.query("DELETE FROM kendaraan WHERE model ILIKE '%RINGKASAN STATISTIK%'");
  console.log('Hapus baris RINGKASAN STATISTIK:', delRes.rowCount);

  // 2. Koreksi data ISUZU
  await applyFixes([
    // Traga: 4JA1-L 2.5L Turbo Euro 2 / 4JA1-CR Euro 4, Manual 5-speed, Pickup
    { id: 7233, tahun: '2018–sekarang', kategori: 'Pickup / Commercial', kode_mesin: '4JA1-L 2.5L 4-Silinder Direct Injection Turbo', kapasitas_cc: '2499 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed' },
    
    // Bison (berbasis L300 dengan mesin Isuzu 4JA1-L 2.5L, Manual)
    { id: 7234, tahun: '2010–2018', kategori: 'Pickup / Commercial', kode_mesin: '4JA1-L 2.5L 4-Silinder Direct Injection Turbo', kapasitas_cc: '2499 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed' },

    // Panther Pickup
    { id: 7224, tahun: '1996–2021', kategori: 'Pickup / Commercial', kode_mesin: '4JA1 2.5L Direct Injection', kapasitas_cc: '2499 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed' },

    // Panther Kapsul / Touring (Semua Panther bermesin 4JA1 / 4JA1-L Turbo 2499cc, transmisi Manual 5-speed atau AT 4-speed untuk varian LS/Grand Touring)
    { ids: [7212, 7213, 7214, 7215, 7216, 7217, 7218, 7219, 7220, 7221, 7223, 7225, 7226, 7228, 7229, 7230],
      tahun: '2000–2021', kategori: 'MPV Diesel', kode_mesin: '4JA1-L 2.5L Direct Injection Turbo', kapasitas_cc: '2499 cc', tipe_transmisi: 'Manual / AT', detail_transmisi: 'Manual 5-speed / AT 4-speed' },

    // Panther lama / Miyabi / TA
    { ids: [7222, 7227], tahun: '1991–2000', kategori: 'MPV Diesel', kode_mesin: 'C223 2.3L / 4JA1 2.5L', kapasitas_cc: '2238 cc / 2499 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed' },

    // MU-7 (pasar impor/Thailand, basis D-Max)
    { id: 7210, tahun: '2004–2013', kategori: 'SUV', kode_mesin: '4JJ1-TC 3.0L Common Rail Turbo', kapasitas_cc: '2999 cc', tipe_transmisi: 'Manual / AT' },

    // Elf series: Kategori adalah Truk / Commercial, Manual 5-speed / 6-speed
    { ids: [7235, 7236, 7237, 7238, 7239], kategori: 'Truk Ringan / Bus', kode_mesin: '4JJ1-TCC 3.0L / 4HL1-TCS 4.8L Common Rail Euro 4', kapasitas_cc: '2999 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed / 6-speed' },

    // Giga series: Kategori Heavy Duty Truk, transmisi Manual 6/9-speed
    { ids: [7240, 7241, 7242, 7243, 7244, 7245, 7246, 7247], kategori: 'Truk Sedang & Berat', kode_mesin: '6HK1-TCS 7.8L 6-Silinder Heavy Duty Common Rail Euro 4', kapasitas_cc: '7790 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 6-speed / 9-speed' },

    // Baris generik summary / model lama
    { ids: [7231, 7232, 7249, 7250, 7251], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U, detail_transmisi: U }
  ]);

  process.exit(0);
})();
