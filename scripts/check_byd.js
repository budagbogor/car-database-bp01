'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');
pool.connect().then(async client => {
  const r = await client.query(`SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc, tipe_transmisi FROM kendaraan WHERE merek ILIKE '%BYD%' ORDER BY model, tahun`);
  console.log(`Total BYD: ${r.rows.length}`);
  r.rows.forEach(x => console.log(`ID:${x.id} | ${x.model} | ${x.tahun} | ${x.bahan_bakar}`));
  client.release(); await pool.end();
}).catch(console.error);
