'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Golf GTI: EA888 2.0 TSI (1984 cc) 6-speed wet DSG (DQ250) / 7-speed (DQ381)
    { id: 7545, tahun: '2013–sekarang', kode_mesin: 'EA888 2.0L TSI Turbocharged Direct Injection', kapasitas_cc: '1984 cc', tipe_transmisi: 'DSG', detail_transmisi: 'DSG 6-Speed (DQ250) / 7-Speed (DQ381)' },
    // Golf Mk7 1.4 TSI: EA211 1.4 TSI (1395 cc) 7-speed dry DSG (DQ200)
    { ids: [7543, 7544], tahun: '2013–2020', kode_mesin: 'EA211 1.4L TSI Turbocharged Direct Injection', kapasitas_cc: '1395 cc', tipe_transmisi: 'DSG', detail_transmisi: 'DSG 7-Speed (DQ200)' },

    // Scirocco: 1.4 TSI Twincharger / Turbo (1390 cc) vs Scirocco R: EA113 2.0 TSI (1984 cc)
    { id: 7549, tahun: '2010–2017', kode_mesin: 'EA111 1.4L TSI Twincharger / Turbo', kapasitas_cc: '1390 cc', tipe_transmisi: 'DSG', detail_transmisi: 'DSG 7-Speed (DQ200)' },
    { id: 7550, tahun: '2011–2017', kode_mesin: 'EA113 2.0L TSI Turbocharged', kapasitas_cc: '1984 cc', tipe_transmisi: 'DSG', detail_transmisi: 'DSG 6-Speed Wet (DQ250)' },

    // Polo: Polo 1.2 TSI (1197 cc)
    { ids: [7547, 7548], tahun: '2015–2021', kode_mesin: 'EA211 1.2L TSI Turbocharged', kapasitas_cc: '1197 cc', tipe_transmisi: 'DSG', detail_transmisi: 'DSG 7-Speed (DQ200)' },

    // Tiguan Allspace: EA211 1.4 TSI (1395 cc) di Indonesia dengan 6-speed wet DSG (DQ250)
    { ids: [7532, 7533], tahun: '2019–sekarang', kode_mesin: 'EA211 1.4L TSI Turbocharged', kapasitas_cc: '1395 cc', tipe_transmisi: 'DSG', detail_transmisi: 'DSG 6-Speed Wet (DQ250)' },

    // T-Cross: EA211 1.0L TSI 3-Silinder Turbo (999 cc) 6AT Tiptronic
    { ids: [7529, 7530], tahun: '2022–sekarang', kode_mesin: 'EA211 1.0L TSI 3-Silinder Turbocharged', kapasitas_cc: '999 cc', tipe_transmisi: 'AT', detail_transmisi: '6-Speed Automatic Tiptronic' },

    // ID. Buzz
    { id: 7528, tahun: '2023–sekarang', kategori: 'MPV Listrik', tipe_transmisi: 'Single-Speed' },

    // VW Klasik / Komersial / Kurang jelas
    { ids: [7535, 7536, 7537, 7538, 7540, 7541, 7551, 7553, 7555, 7556, 7557], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U, detail_transmisi: U }
  ]);
  process.exit(0);
})();
