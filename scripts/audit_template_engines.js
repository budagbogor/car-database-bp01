'use strict';
require('dotenv').config();
const pool = require('../db');

(async () => {
  const { rows } = await pool.query('SELECT id, merek, model, tahun, kode_mesin, kapasitas_cc, tipe_transmisi, detail_transmisi FROM kendaraan ORDER BY merek, model');
  // Template = kode_mesin string yang dipakai >= 4 model berbeda
  const byEng = {};
  rows.forEach(r => { (byEng[r.kode_mesin] = byEng[r.kode_mesin] || []).push(r); });
  const suspects = Object.entries(byEng).filter(([k, v]) => v.length >= 4).sort((a, b) => b[1].length - a[1].length);
  console.log('Kode mesin dipakai >=4 model:', suspects.length);
  let total = 0;
  suspects.forEach(([k, v]) => {
    total += v.length;
    const brands = [...new Set(v.map(x => x.merek))];
    console.log(`\n[${v.length}x | ${brands.length} merek] ${k}\n   brands: ${brands.slice(0, 8).join(', ')}`);
  });
  console.log('\nTotal baris terdampak:', total);
  const generic = rows.filter(r => /cek generasi spesifik|sebelum 2020/i.test(r.tahun || ''));
  console.log('Tahun generik:', generic.length);
  const byBrand = {};
  generic.forEach(r => byBrand[r.merek] = (byBrand[r.merek] || 0) + 1);
  console.table(byBrand);
  await pool.end();
})();
