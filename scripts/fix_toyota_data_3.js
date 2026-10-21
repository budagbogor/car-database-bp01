'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Rush generasi 1 (2006–2017) = 3SZ-VE 1.5L (bukan 1TR-FE milik Innova)
    { id: 6157, kode_mesin: '3SZ-VE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1495 cc', tahun: '2006–2017' },
    { ids: [6658, 6659], tahun: '2006–2017', kapasitas_cc: '1495 cc' },
    // Rush generasi 2 (2018+) = 2NR-VE 1.5L
    { id: 6134, kode_mesin: '2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1496 cc', tahun: '2018–sekarang' },
    // Yaris generasi 2 (1NZ-FE) berakhir 2013; 2016+ varian CVT bukan manual
    { ids: [6662], tahun: '2006–2013' },
    { id: 6660, tipe_transmisi: 'CVT', tahun: '2016–sekarang' },
    // Yaris Cross: M15A-FKS tidak dipakai versi Indonesia; samakan dengan baris lain (2NR-VE)
    { ids: [6435, 6437], tahun: '2023–sekarang', kode_mesin: '2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1496 cc' },
    // RAV4 PHEV (XA50)
    { id: 6714, tahun: '2020–sekarang (XA50 PHEV)' },
    // Prado Diesel generik: tidak ada identitas mesin yang bisa dipastikan
    { id: 6728, kode_mesin: U, kapasitas_cc: U },
  ]);
  await pool.end();
})();
