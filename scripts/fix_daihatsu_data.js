'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;
const ENG_U = { kode_mesin: U, kapasitas_cc: U };

(async () => {
  await applyFixes([
    // Gran Max / Luxio: bensin (K3-DE 1.3 / 3SZ-VE 1.5) — bukan diesel
    { id: 6175, bahan_bakar: 'Bensin', kode_mesin: '3SZ-VE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1495 cc' },
    { id: 6174, kode_mesin: 'K3-DE 1.3L / 3SZ-VE 1.5L', kapasitas_cc: '1298 cc / 1495 cc' },
    { id: 6496, kategori: 'Pickup / Minibus', kapasitas_cc: '1298 cc' },
    { id: 6494, kategori: 'Pickup / Minibus', tahun: '2007–sekarang', kode_mesin: '3SZ-VE', kapasitas_cc: '1495 cc' },
    { id: 6780, bahan_bakar: 'Bensin', kategori: 'MPV', tahun: '2009–sekarang', kode_mesin: '3SZ-VE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1495 cc', tipe_transmisi: 'Manual / AT' },

    // Pickup/truk Daihatsu: bukan template "Turbo Diesel Common Rail" + AT 6/8-speed
    { id: 6787, ...ENG_U, tipe_transmisi: U },
    { ids: [6783, 6785, 6786], bahan_bakar: 'Bensin', ...ENG_U, tipe_transmisi: 'Manual' },

    // Terios gen 1: hanya 3SZ-VE 1.5L (dijual di Indonesia)
    { id: 6169, kode_mesin: '3SZ-VE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1495 cc', tipe_transmisi: 'Manual / AT' },

    // Rocky: 1.0 Turbo = 1KR-VET, 1.2 = WA-VE (bukan 1NR-VE)
    { id: 6171, kode_mesin: '1KR-VET 1.0L Turbo / WA-VE 1.2L', kapasitas_cc: '998 cc / 1198 cc' },
    { id: 6781, tahun: '2022–sekarang', kode_mesin: 'WA-VEX 1.2L 3-Silinder (generator) + Motor Listrik — e-SMART Hybrid', tipe_transmisi: U },

    // Ayla 1.2 CVT tercatat Manual
    { id: 6486, tipe_transmisi: 'CVT' },
    // Sigra: kategori konsisten LCGC MPV
    { ids: [6485, 6483, 6484], kategori: 'LCGC MPV' },

    // Xenia: tahun generasi
    { ids: [6468, 6469, 6470, 6471, 6472, 6473], tahun: '2015–2021' },
    { id: 6778, tahun: '2015–2021', kode_mesin: '1NR-VE 1.3L / 2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i', tipe_transmisi: 'Manual / AT' },
    { id: 6779, tahun: '2011–2015', kode_mesin: 'K3-VE 1.3L / 3SZ-VE 1.5L', kapasitas_cc: '1298 cc / 1495 cc', tipe_transmisi: 'Manual / AT' },

    // Feroza: HD-E 1.6L
    { id: 6179, kode_mesin: 'HD-E 1.6L', kapasitas_cc: '1589 cc' },
  ]);
  process.exit(0);
})();
