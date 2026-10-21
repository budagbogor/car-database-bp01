'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

/** Terapkan daftar perbaikan. Hanya kolom yang tercantum yang diubah. id2/ids = baris lain dengan nilai sama. */
module.exports = async function applyFixes(fixes) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    let n = 0;
    for (const f of fixes) {
      const ids = [f.id, ...(f.ids || [])];
      const cols = Object.keys(f).filter(k => k !== 'id' && k !== 'ids');
      const set = cols.map((c, i) => `${c} = $${i + 1}`).join(', ');
      const r = await client.query(
        `UPDATE kendaraan SET ${set}, updated_at = NOW() WHERE id = ANY($${cols.length + 1})`,
        [...cols.map(c => f[c]), ids]);
      n += r.rowCount;
    }
    await client.query('COMMIT');
    console.log('Baris diperbarui:', n);
  } catch (e) { await client.query('ROLLBACK'); console.error('ROLLBACK:', e.message); }
  finally { client.release(); await pool.end(); }
};
module.exports.UNVERIFIED = 'Belum terverifikasi — cek buku manual / ATPM';
