'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');
const applyFixes = require('./_apply_fixes');

// 1) Perbaikan global yang murni mekanis: rentang tahun terbalik ("2022 - 2015" -> "2015–2022")
async function swapReversedYears() {
  const { rows } = await pool.query(`SELECT id, tahun FROM kendaraan WHERE tahun ~ '^\\d{4}\\s*[-–]\\s*\\d{4}$'`);
  let n = 0;
  for (const r of rows) {
    const [a, b] = r.tahun.split(/\s*[-–]\s*/).map(Number);
    if (a > b) { await pool.query('UPDATE kendaraan SET tahun = $1, updated_at = NOW() WHERE id = $2', [`${b}–${a}`, r.id]); n++; }
  }
  console.log('Rentang tahun terbalik diperbaiki:', n);
}

(async () => {
  await swapReversedYears();
  await applyFixes([
    // Agya 1.2 (2017–2023) = 3NR-VE; WA-VE baru dipakai Agya generasi 2023+
    { id: 6679, ids: [6680], tahun: '2017–2023', kode_mesin: '3NR-VE 1.2L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1197 cc' },

    // Yaris XP150 = 2NR-FE 1.5L (1NZ-FE adalah Yaris generasi lama)
    { id: 6756, tahun: '2014–sekarang', kode_mesin: '2NR-FE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1496 cc' },

    // Camry XV70 hanya A25A-FKS (2AR-FE = XV50)
    { id: 6458, kode_mesin: 'A25A-FKS 2.5L 4-Silinder Dynamic Force Dual VVT-i', kapasitas_cc: '2487 cc', detail_transmisi: 'Direct Shift 8-Speed Automatic' },

    // Alphard/Vellfire
    { id: 6334, kode_mesin: 'A25A-FKS 2.5L (bensin) / A25A-FXS 2.5L Atkinson + Motor Listrik (hybrid)', kapasitas_cc: '2487 cc', detail_transmisi: 'Direct Shift CVT (bensin) / E-CVT (hybrid)' },
    { id: 6160, tahun: '2015–2023', kode_mesin: '2AR-FE 2.5L / 2GR-FKS 3.5L V6', kapasitas_cc: '2494 cc / 3456 cc', tipe_transmisi: 'AT', detail_transmisi: 'Automatic 6-Speed (2.5L) / Automatic 8-Speed (3.5L)' },
    { id: 6767, detail_transmisi: 'Automatic 6-Speed (2.5L) / Automatic 8-Speed (3.5L)', tipe_transmisi: 'AT' },

    // bZ4X
    { id: 6716, ids: [6717], tahun: '2022–sekarang' },
  ]);
})();
