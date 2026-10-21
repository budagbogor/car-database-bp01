'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Omoda 5 (1.5 Turbo = SQRE4T15C CVT 9-speed simulated)
    { id: 7104, tahun: '2023–sekarang', kode_mesin: '1.5L TCI (SQRE4T15C) Turbocharged', kapasitas_cc: '1498 cc', tipe_transmisi: 'CVT', detail_transmisi: 'CVT 9-Speed Simulated' },
    // Omoda 5 GT (1.6 TGDI Direct Injection = SQRF4J16 7-DCT)
    { id: 7105, tahun: '2023–sekarang', kode_mesin: '1.6L TGDI (SQRF4J16) Direct Injection Turbo', kapasitas_cc: '1598 cc', tipe_transmisi: 'DCT', detail_transmisi: '7-Speed Dual Clutch Transmission' },
    // Omoda E5 (Motor listrik 150 kW)
    { id: 7106, tahun: '2024–sekarang', kode_mesin: 'Permanent Magnet Synchronous Motor (150 kW)', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'Single Speed Reduction Gear' },

    // Tiggo 8 / Tiggo 8 Pro / Pro Max
    { id: 7109, tahun: '2024–sekarang', kode_mesin: '1.6L TGDI (SQRF4J16) Turbocharged', kapasitas_cc: '1598 cc', tipe_transmisi: 'DCT', detail_transmisi: '7-Speed Dual Clutch' },
    { id: 7110, tahun: '2022–sekarang', kode_mesin: '2.0L TGDI (SQRF4J20) Turbocharged', kapasitas_cc: '1998 cc', tipe_transmisi: 'DCT', detail_transmisi: '7-Speed Dual Clutch' },

    // Chery lawas di Indonesia (QQ3 = 812 cc SQR372 / 1083 cc SQR472, bukan 1.5 Turbo!)
    { id: 7122, tahun: '2006–2012', kategori: 'City Car', kode_mesin: 'SQR372 0.8L / SQR472 1.1L', kapasitas_cc: '812 cc / 1083 cc', tipe_transmisi: 'Manual / AMT' },
    { id: 7121, tahun: '2006–2012', kategori: 'MPV', kode_mesin: 'ACTECO 2.0L (SQR484F)', kapasitas_cc: '1971 cc', tipe_transmisi: 'Manual / AT' },
    { id: 7124, tahun: '2007–2013', kategori: 'SUV', kode_mesin: 'ACTECO 2.0L (SQR484F)', kapasitas_cc: '1971 cc', tipe_transmisi: 'Manual / AT' },

    // Placeholder / generik
    { ids: [7107, 7108, 7111, 7112, 7113, 7114, 7115, 7116, 7118, 7119, 7120, 7123, 7130], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U }
  ]);
  process.exit(0);
})();
