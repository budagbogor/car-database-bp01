'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function getAIONdetail() {
  const client = await pool.connect();
  try {
    const { rows } = await client.query(`SELECT * FROM kendaraan WHERE merek ILIKE '%AION%' ORDER BY model, tahun`);
    console.log(JSON.stringify(rows, null, 2));
  } finally {
    client.release();
    await pool.end();
  }
}
getAIONdetail().catch(console.error);
