'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;
const ENG_U = { kode_mesin: U, kapasitas_cc: U };

(async () => {
  await applyFixes([
    // === APV: Suzuki APV memakai G15A 1.5L (bukan K15B/K14C/K12M), diluncurkan 2004 ===
    { ids: [6874, 6875, 6876, 6877], bahan_bakar: 'Bensin', kategori: 'MPV', tahun: '2004–sekarang',
      kode_mesin: 'G15A 1.5L 4-Silinder SOHC 16V', kapasitas_cc: '1493 cc', tipe_transmisi: 'Manual / AT' },
    { ids: [6627, 6628], tahun: '2004–sekarang', kategori: 'MPV', kapasitas_cc: '1493 cc' },

    // === Carry / pickup: semuanya bensin (bukan diesel + AT 6/8-speed) ===
    { id: 6881, bahan_bakar: 'Bensin', tahun: '2019–sekarang', kode_mesin: 'K15B 1.5L 4-Silinder DOHC VVT', kapasitas_cc: '1462 cc', tipe_transmisi: 'Manual' },
    { id: 6885, bahan_bakar: 'Bensin', kode_mesin: 'K15B 1.5L 4-Silinder DOHC VVT', kapasitas_cc: '1462 cc', tipe_transmisi: 'Manual' },
    { id: 6882, bahan_bakar: 'Bensin', kode_mesin: 'G15A 1.5L 4-Silinder SOHC 16V', kapasitas_cc: '1493 cc', tipe_transmisi: 'Manual' },
    { ids: [6883, 6884, 6886, 6887], bahan_bakar: 'Bensin', ...ENG_U, tipe_transmisi: 'Manual' },
    { id: 6878, ...ENG_U }, // Ertiga Diesel tidak dijual resmi di Indonesia

    // === Ertiga Hybrid / Fronx Hybrid: SHVS (mild hybrid) memakai K15B, bukan Z15E (kode itu tidak ada) ===
    { id: 6879, tahun: '2022–sekarang', kode_mesin: 'K15B 1.5L 4-Silinder DOHC VVT + SHVS (Mild Hybrid)', kapasitas_cc: '1462 cc', tipe_transmisi: 'Manual / AT', detail_transmisi: 'Manual 5-speed / Automatic 4-speed' },
    { id: 6393, kode_mesin: 'K15B 1.5L 4-Silinder DOHC VVT + SHVS (Mild Hybrid)', kapasitas_cc: '1462 cc' },
    { id: 6638, kode_mesin: 'K15B 1.5L 4-Silinder DOHC VVT + SHVS (Mild Hybrid)', kapasitas_cc: '1462 cc' },
    { id: 6357, kode_mesin: 'K15C 1.5L 4-Silinder DOHC + SHVS (Mild Hybrid)', kapasitas_cc: '1462 cc' },

    // === Jimny ===
    { ids: [6863, 6866], kode_mesin: 'K15B 1.5L 4-Silinder DOHC VVT', kapasitas_cc: '1462 cc', tipe_transmisi: 'Manual / AT', detail_transmisi: 'Manual 5-speed / Automatic 4-speed' },
    { id: 6212, tipe_transmisi: 'Manual / AT' },
    { id: 6865, tahun: '2001–2018', kode_mesin: 'M13A 1.3L 4-Silinder DOHC VVT', kapasitas_cc: '1328 cc', tipe_transmisi: 'Manual / AT' },
    { id: 6867, kode_mesin: 'F8A 0.8L 4-Silinder SOHC', kapasitas_cc: '797 cc', tipe_transmisi: 'Manual' },
    { id: 6868, kode_mesin: 'G13A 1.3L 4-Silinder SOHC', kapasitas_cc: '1324 cc', tipe_transmisi: 'Manual' },
    { ids: [6864, 6869], ...ENG_U },

    // === Karimun ===
    { id: 6856, kode_mesin: 'K10B 1.0L 3-Silinder DOHC', kapasitas_cc: '998 cc', tipe_transmisi: 'Manual / AT' },
    { id: 6857, kode_mesin: 'K10B 1.0L 3-Silinder DOHC', kapasitas_cc: '998 cc', tipe_transmisi: 'Manual / AGS' },
    { id: 6855, ...ENG_U },

    // === Grand Vitara generasi lama ===
    { id: 6870, tahun: '2006–2016', kode_mesin: 'J20A 2.0L / J24B 2.4L', kapasitas_cc: '1995 cc / 2393 cc', tipe_transmisi: 'Manual / AT' },

    // === S-Cross: M15A tidak dipakai S-Cross (M15A = Aerio/Swift/SX4 lama) ===
    { ids: [6625, 6626], kode_mesin: 'M16A 1.6L 4-Silinder DOHC VVT', kapasitas_cc: '1586 cc' },
    { ids: [6871, 6872], ...ENG_U },

    // === Baris template tanpa identitas jelas / model tidak dijual resmi di Indonesia ===
    { ids: [6861, 6873, 6852, 6853, 6854, 6858, 6859, 6860, 6862, 6888], ...ENG_U, tipe_transmisi: U },
  ]);
  process.exit(0);
})();
