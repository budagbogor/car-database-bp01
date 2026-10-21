'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // 3008 & 5008 (generasi modern Astra Peugeot)
    { id: 7426, tahun: '2018–2024', kode_mesin: '1.6L THP (EP6FDT / EP6CDT) Turbo', kapasitas_cc: '1598 cc', tipe_transmisi: 'AT', detail_transmisi: 'EAT6 6-Speed Automatic' },
    { id: 7427, tahun: '2019–2024', kode_mesin: '1.6L THP (EP6FDT / EP6CDT) Turbo', kapasitas_cc: '1598 cc', tipe_transmisi: 'AT', detail_transmisi: 'EAT6 6-Speed Automatic' },

    // RCZ (2010–2015): 1.6 THP (EP6CDT), 6AT
    { id: 7439, tahun: '2010–2015', kode_mesin: '1.6L THP (EP6CDT) Turbo', kapasitas_cc: '1598 cc', tipe_transmisi: 'AT', detail_transmisi: '6-Speed Automatic' },

    // 206 (populer di Indonesia 2000–2006): TU3JP 1.4L 8V (1360 cc) / TU5JP4 1.6L 16V (1587 cc), Manual 5-speed / AL4 AT
    { id: 7428, tahun: '2000–2006', kode_mesin: 'TU3JP 1.4L 8V / TU5JP4 1.6L 16V', kapasitas_cc: '1360 cc / 1587 cc', tipe_transmisi: 'Manual / AT', detail_transmisi: 'Manual 5-speed / 4-Speed AL4 AT' },

    // 207 (2007–2013 sedan/hatch): TU3A 1.4L / EP6 1.6L
    { id: 7429, tahun: '2007–2013', kode_mesin: 'TU3A 1.4L / EP6 1.6L', kapasitas_cc: '1360 cc / 1598 cc', tipe_transmisi: 'Manual / AT' },

    // 307 (2001–2008): TU5JP4 1.6L / EW10J4 2.0L
    { id: 7432, tahun: '2001–2008', kode_mesin: 'TU5JP4 1.6L / EW10A 2.0L', kapasitas_cc: '1587 cc / 1997 cc', tipe_transmisi: 'Manual / AT' },

    // 406 (1996–2004): XU7JP4 1.8L / XU10J4R 2.0L / EW10J4 2.0L
    { id: 7434, tahun: '1996–2004', kode_mesin: 'XU10J4R 2.0L / EW10J4 2.0L 16V', kapasitas_cc: '1997 cc', tipe_transmisi: 'Manual / AT' },

    // Model jadul / belum terverifikasi
    { ids: [7430, 7431, 7433, 7435, 7436, 7437, 7438, 7440, 7441, 7442], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U, detail_transmisi: U }
  ]);
  process.exit(0);
})();
