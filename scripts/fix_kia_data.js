'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Pregio & Travello: Minibus komersial bermesin J2 2.7L Diesel non-turbo / JT 3.0L Diesel, Manual 5-speed
    { ids: [6927, 6928, 6931], tahun: '2004–2016', kategori: 'Van / Commercial', bahan_bakar: 'Diesel',
      kode_mesin: 'J2 2.7L 4-Silinder Diesel', kapasitas_cc: '2665 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed' },

    // Big-Up (K2700): Pickup bermesin J2 2.7L Diesel Manual 5-speed
    { id: 6932, tahun: '2004–2020', kategori: 'Pickup / Commercial', bahan_bakar: 'Diesel',
      kode_mesin: 'J2 2.7L 4-Silinder Diesel', kapasitas_cc: '2665 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed' },

    // Carnival & Sedona
    { id: 6563, bahan_bakar: 'Bensin' }, // Lambda II 3.3L bensin
    { id: 6275, bahan_bakar: 'Diesel', kode_mesin: 'Smartstream D2.2 CRDi eVGT', kapasitas_cc: '2151 cc', tipe_transmisi: 'AT' },
    { id: 6923, tahun: '2021–sekarang', kategori: 'MPV Premium', bahan_bakar: 'Diesel', kode_mesin: 'Smartstream D2.2 CRDi eVGT', kapasitas_cc: '2151 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },
    { id: 6924, tahun: '2021–sekarang', kategori: 'MPV Premium', bahan_bakar: 'Diesel', kode_mesin: 'Smartstream D2.2 CRDi eVGT', kapasitas_cc: '2151 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },
    { id: 6925, tahun: '2016–2021', kategori: 'MPV Premium', bahan_bakar: 'Bensin', kode_mesin: 'Lambda II 3.3L V6 MPI', kapasitas_cc: '3342 cc', tipe_transmisi: 'AT', detail_transmisi: '6-Speed Automatic' },
    { id: 6926, tahun: '2016–2021', kategori: 'MPV Premium', bahan_bakar: 'Diesel', kode_mesin: 'R 2.2L CRDi eVGT Diesel', kapasitas_cc: '2199 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },

    // Visto (kembaran Hyundai Atoz): Epsilon 1.0L bensin
    { id: 6920, tahun: '2000–2004', kategori: 'City Car', kode_mesin: 'Epsilon 1.0L (G4HC)', kapasitas_cc: '999 cc', tipe_transmisi: 'Manual / AT' },

    // Sportage
    { id: 6278, bahan_bakar: 'Bensin', kode_mesin: 'Nu 2.0L MPI / Smartstream G2.0', kapasitas_cc: '1999 cc' },
    { id: 6921, tahun: '2013–2018', kategori: 'SUV', kode_mesin: 'Theta II 2.4L MPI / R 2.2L CRDi', kapasitas_cc: '2359 cc / 2199 cc', tipe_transmisi: 'AT' },
    { id: 6922, tahun: '2011–2016', kategori: 'SUV', bahan_bakar: 'Diesel', kode_mesin: 'R 2.0L CRDi eVGT Diesel', kapasitas_cc: '1995 cc', tipe_transmisi: 'AT' },

    // Carens II / Carens lama (2000-an): Beta 1.8L / 2.0L
    { id: 6560, kategori: 'MPV' },

    // Model lama / sedan yang tidak jelas / placeholder
    { ids: [6916, 6917, 6918, 6919, 6929, 6930], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U }
  ]);
  process.exit(0);
})();
