'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Staria: di Indonesia hanya mesin Diesel 2.2 CRDi (D4HB/R2.2) 8AT
    { id: 6913, tahun: '2021–sekarang', bahan_bakar: 'Diesel', kategori: 'MPV Premium',
      kode_mesin: 'D4HB 2.2L CRDi eVGT Diesel', kapasitas_cc: '2199 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },

    // H-1: Varian bensin (Theta II 2.4L) dan Diesel (A2 2.5L CRDi VGT)
    { ids: [6555, 6552], bahan_bakar: 'Bensin', kategori: 'MPV Besar' },
    { ids: [6553, 6554], kategori: 'MPV Besar' },
    { id: 6910, tahun: '2008–2021', kategori: 'MPV Besar', bahan_bakar: 'Bensin', kode_mesin: 'Theta II 2.4L MPI', kapasitas_cc: '2359 cc', tipe_transmisi: 'AT / Manual' },
    { id: 6911, tahun: '2008–2021', kategori: 'MPV Besar', bahan_bakar: 'Diesel', kode_mesin: 'A2 2.5L CRDi VGT', kapasitas_cc: '2497 cc', tipe_transmisi: 'AT / Manual' },

    // Palisade: Di Indonesia varian populer R2.2 CRDi Diesel
    { ids: [6548, 6549], kategori: 'SUV Premium 7-seat' },

    // Santa Fe
    { ids: [6546, 6547], kategori: 'SUV' },
    { id: 6904, tahun: '2012–sekarang', kategori: 'SUV', kode_mesin: 'Theta II 2.4L MPI / Smartstream G2.5 MPI', kapasitas_cc: '2359 cc / 2497 cc', tipe_transmisi: 'AT' },
    { id: 6905, tahun: '2012–sekarang', kategori: 'SUV', kode_mesin: 'R 2.2L CRDi eVGT Diesel', kapasitas_cc: '2199 cc', tipe_transmisi: 'AT' },
    { id: 6908, tahun: '2012–sekarang', kategori: 'SUV', kode_mesin: 'Theta II 2.4L MPI / Smartstream G2.5 MPI', kapasitas_cc: '2359 cc / 2497 cc', tipe_transmisi: 'AT' },
    { id: 6909, tahun: '2012–sekarang', kategori: 'SUV', kode_mesin: 'R 2.2L CRDi eVGT Diesel', kapasitas_cc: '2199 cc', tipe_transmisi: 'AT' },

    // Creta / Stargazer kode mesin Indonesia: Smartstream G1.5 MPI (G4FL) bukan G4FG
    { ids: [6262, 6264], kode_mesin: 'Smartstream G1.5 MPI (G4FL)', kapasitas_cc: '1497 cc' },

    // Kona Electric
    { id: 6903, tahun: '2020–sekarang', kode_mesin: 'Permanent Magnet Synchronous Motor (100 kW / 150 kW)', kapasitas_cc: 'N/A (Motor Listrik)' },
    { id: 6907, tahun: '2019–2021', kode_mesin: 'Nu 2.0L MPI', kapasitas_cc: '1999 cc', tipe_transmisi: 'AT' },

    // Ioniq EV
    { id: 6899, tahun: '2020–2022', kode_mesin: 'Permanent Magnet Synchronous Motor 100 kW (38.3 kWh)', kapasitas_cc: 'N/A (Motor Listrik)' },

    // Model lama: Trajet (2.0L G4JP / 2.7 V6), Atoz (G4HC 1.0 / G4HG 1.1), Getz (G4EA 1.3 / G4ED 1.4), Matrix, Accent
    { id: 6892, tahun: '2000–2008', kategori: 'City Car', kode_mesin: 'G4HC 1.0L / G4HG 1.1L Epsilon', kapasitas_cc: '999 cc / 1086 cc', tipe_transmisi: 'Manual / AT' },
    { id: 6894, tahun: '2003–2009', kategori: 'Hatchback', kode_mesin: 'G4EA 1.3L / G4EE 1.4L Alpha', kapasitas_cc: '1341 cc / 1399 cc', tipe_transmisi: 'Manual / AT' },
    { id: 6895, tahun: '2011–2016', kategori: 'Hatchback', kode_mesin: 'Gamma 1.4L / Kappa 1.4L MPI', kapasitas_cc: '1396 cc / 1368 cc', tipe_transmisi: 'Manual / AT' },
    { id: 6901, tahun: '2000–2009', kategori: 'MPV', kode_mesin: 'Sirius 2.0L (G4JP) / Beta 2.0L (G4GC)', kapasitas_cc: '1997 cc', tipe_transmisi: 'Manual / AT' },
    { id: 6896, tahun: '2008–2017', kategori: 'City Car', kode_mesin: 'Epsilon 1.1L / Kappa 1.25L', kapasitas_cc: '1086 cc / 1248 cc', tipe_transmisi: 'Manual / AT' },
    { id: 6897, tahun: '2009–2016', kategori: 'Hatchback', kode_mesin: 'Gamma 1.4L MPI', kapasitas_cc: '1396 cc', tipe_transmisi: 'Manual / AT' },

    // Unverified / generic placeholder
    { ids: [6891, 6893, 6898, 6900, 6902, 6912], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U }
  ]);
  process.exit(0);
})();
