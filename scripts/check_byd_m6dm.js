'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');
pool.connect().then(async client => {
  const r = await client.query(`SELECT * FROM kendaraan WHERE id = 7092`);
  console.log(JSON.stringify(r.rows[0], null, 2));
  client.release(); await pool.end();
}).catch(console.error);
