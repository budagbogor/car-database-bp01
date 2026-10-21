'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Mustang: 2.3L EcoBoost / 5.0L Coyote V8 (bukan 1.5L 1498cc)
    { id: 7149, tahun: '2015–sekarang', kode_mesin: '2.3L EcoBoost Turbo / 5.0L Coyote V8', kapasitas_cc: '2261 cc / 5038 cc', tipe_transmisi: 'AT 10-speed / AT 6-speed' },

    // Ranger & Everest: CC yang benar adalah 1996 cc (2.0 Bi-Turbo / Single Turbo) atau 2198 cc (2.2) / 3198 cc (3.2), bukan 1498 cc!
    { ids: [7157, 7158, 7159, 7160, 7161], tahun: '2015–sekarang', kapasitas_cc: '1996 cc / 2198 cc' },
    { ids: [7167, 7168, 7169, 7170, 7171, 7172, 7173], tahun: '2015–sekarang', kapasitas_cc: '1996 cc / 2198 cc' },

    // EcoSport: 1.5L Ti-VCT (1499 cc)
    { ids: [7164, 7165], tahun: '2014–2018', kode_mesin: '1.5L Ti-VCT 4-Silinder', kapasitas_cc: '1499 cc', tipe_transmisi: 'AT / Manual', detail_transmisi: 'PowerShift 6-Speed / Manual 5-speed' },

    // Fiesta: 1.4L / 1.5L / 1.6L Ti-VCT atau 1.0L EcoBoost
    { id: 7152, tahun: '2010–2016', kode_mesin: '1.0L EcoBoost Turbo / 1.5L Ti-VCT', kapasitas_cc: '998 cc / 1499 cc' },
    { id: 7153, tahun: '2010–2016', kode_mesin: '1.5L Ti-VCT / 1.6L Ti-VCT', kapasitas_cc: '1499 cc / 1596 cc' },

    // Focus: Duratec 2.0L GDI (1999 cc)
    { ids: [7150, 7151], tahun: '2012–2016', kode_mesin: '2.0L Ti-VCT GDI Duratec', kapasitas_cc: '1999 cc', tipe_transmisi: 'AT', detail_transmisi: 'PowerShift 6-Speed Dual Clutch' },

    // Escape: Duratec 2.0L / 2.3L / 3.0L V6
    { ids: [7162, 7163], tahun: '2002–2012', kode_mesin: 'Duratec 2.3L 4-Silinder / 3.0L V6', kapasitas_cc: '2261 cc / 2967 cc', tipe_transmisi: 'AT', detail_transmisi: 'Automatic 4-speed' },

    // Model jadul / komersial lawas
    { ids: [7154, 7155, 7156, 7166, 7174, 7175], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U }
  ]);
  process.exit(0);
})();
