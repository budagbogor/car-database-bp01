'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

const UNVERIFIED = 'Belum terverifikasi — cek buku manual / ATPM';
const CVT_FLUID = 'Nissan NS-3 CVT Fluid';
const AT_FLUID  = 'Nissan Matic Fluid (Matic-D / Matic-S)';
const MT_FLUID  = 'Nissan Manual Transmission Fluid (API GL-4, SAE 75W-85)';

// Hanya kolom yang dicantumkan yang diubah.
const fixes = [
  { id: 6840, // GT-R R35
    tahun: '2007–sekarang (R35)', kode_mesin: 'VR38DETT 3.8L V6 Twin-Turbo DOHC 24V', kapasitas_cc: '3799 cc',
    tipe_transmisi: 'Dual Clutch (DCT)', detail_transmisi: 'GR6 6-Speed Dual Clutch Transaxle, AWD ATTESA E-TS',
    oli_transmisi: 'Nissan GT-R DCT Fluid (khusus GR6) — jangan gunakan CVT/ATF umum',
    viskositas_oli: 'SAE 0W-40 / 5W-40 Full Synthetic', standar_oli: 'Full Synthetic performance (rekomendasi Nissan untuk VR38DETT)',
    kapasitas_oli: UNVERIFIED },
  { id: 6841, // Silvia S15
    tahun: '1999–2002 (S15)', kode_mesin: 'SR20DET 2.0L 4-Silinder Turbo DOHC 16V (Spec-S: SR20DE)', kapasitas_cc: '1998 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 6-Speed (Spec-R) / Manual 5-Speed (Spec-S), RWD',
    oli_transmisi: MT_FLUID, viskositas_oli: 'SAE 5W-30 / 10W-40', standar_oli: 'API SM / SN', kapasitas_oli: UNVERIFIED },
  { id: 6846, id2: 6847, // Datsun Go / Go+
    tahun: '2013–2019', bahan_bakar: 'Bensin', kode_mesin: 'HR12DE 1.2L 3-Silinder DOHC 12V', kapasitas_cc: '1198 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed (varian CVT tersedia pada facelift 2018)',
    oli_transmisi: MT_FLUID, viskositas_oli: 'SAE 0W-20 / 5W-30', standar_oli: 'API SN / SP', kapasitas_oli: UNVERIFIED },
  { id: 6849, // NV350 Urvan
    bahan_bakar: 'Diesel', kode_mesin: 'YD25DDTi 2.5L 4-Silinder Turbo Diesel Common Rail', kapasitas_cc: '2488 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed, RWD', oli_transmisi: MT_FLUID,
    viskositas_oli: 'SAE 5W-30 / 10W-40 (diesel)', standar_oli: 'API CI-4 / ACEA B4', kapasitas_oli: UNVERIFIED },
  { id: 6845, // Elgrand E51
    tahun: '2002–2010 (E51)', bahan_bakar: 'Bensin', kode_mesin: 'QR25DE 2.5L (RWD/4WD) / VQ35DE 3.5L V6', kapasitas_cc: '2488 cc / 3498 cc',
    tipe_transmisi: 'AT', detail_transmisi: 'Automatic 5-Speed', oli_transmisi: AT_FLUID, kapasitas_oli: UNVERIFIED },
  { id: 6387, bahan_bakar: 'Bensin' }, // Elgrand E52 bukan diesel
  { id: 6385, bahan_bakar: 'Bensin' }, // March 1.2 bukan diesel
  { id: 6620, bahan_bakar: 'Bensin' }, // Serena C26/C27 bukan diesel
  { id: 6242, // March: HR12DE bukan HR15DE
    kode_mesin: 'HR12DE 1.2L 3-Silinder DOHC 12V', kapasitas_cc: '1198 cc', kapasitas_oli: UNVERIFIED },
  { id: 6610, // X-Trail T31 2.0 CVT
    tahun: '2008–2013 (T31)', kode_mesin: 'MR20DE 2.0L 4-Silinder DOHC 16V', kapasitas_cc: '1997 cc',
    tipe_transmisi: 'CVT', oli_transmisi: CVT_FLUID, kapasitas_oli: UNVERIFIED },
  { id: 6611, tahun: '2001–2007 (T30)' }, // X-Trail 2.0 MT = generasi T30
  { id: 6843, // Livina X-Gear
    tahun: '2009–2019', kode_mesin: 'HR15DE 1.5L 4-Silinder DOHC 16V', kapasitas_cc: '1498 cc',
    tipe_transmisi: 'AT', detail_transmisi: 'Automatic 4-Speed / Manual 5-Speed', oli_transmisi: AT_FLUID },
  { id: 6837, // Latio
    tahun: '2007–2013', kode_mesin: 'HR15DE 1.5L 4-Silinder DOHC 16V', kapasitas_cc: '1498 cc',
    tipe_transmisi: 'AT', detail_transmisi: 'Automatic 4-Speed / Manual 5-Speed', oli_transmisi: AT_FLUID },
  { id: 6835, // Almera N17
    tahun: '2012–2019 (N17)', kode_mesin: 'HR15DE 1.5L 4-Silinder DOHC 16V', kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT', detail_transmisi: 'CVT / Manual 5-Speed', oli_transmisi: CVT_FLUID },
  { id: 6836, // Cefiro A33
    tahun: '1998–2003 (A33)', kode_mesin: 'VQ20DE 2.0L V6 DOHC 24V', kapasitas_cc: '1995 cc',
    tipe_transmisi: 'AT', detail_transmisi: 'Automatic 4-Speed', oli_transmisi: AT_FLUID, kapasitas_oli: UNVERIFIED },
];

(async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    let n = 0;
    for (const f of fixes) {
      const ids = [f.id, f.id2].filter(Boolean);
      const cols = Object.keys(f).filter(k => k !== 'id' && k !== 'id2');
      const set = cols.map((c, i) => `${c} = $${i + 1}`).join(', ');
      const r = await client.query(
        `UPDATE kendaraan SET ${set}, updated_at = NOW() WHERE id = ANY($${cols.length + 1})`,
        [...cols.map(c => f[c]), ids]);
      n += r.rowCount;
    }
    await client.query('COMMIT');
    console.log('Baris diperbarui:', n);
  } catch (e) { await client.query('ROLLBACK'); console.error(e); }
  finally { client.release(); await pool.end(); }
})();
