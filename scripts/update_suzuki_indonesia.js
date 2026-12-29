'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_SUZUKI_BLUE  = 'Suzuki Super Long Life Coolant (SLLC) — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
const COOLANT_SUZUKI_GREEN = 'Suzuki Long Life Coolant (LLC) — Hijau (P-OAT 50/50)';
const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Baleno Hatchback (6852) -> Baleno Hatchback 1.5L Facelift (2022–sekarang, K15B)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Baleno Hatchback 1.5L (Facelift)',
         tahun = '2022–sekarang',
         kategori = 'Hatchback',
         kode_mesin = 'K15B 1.5L 4-Silinder DOHC VVT (104.6 PS / 138 Nm)',
         kapasitas_cc = '1462 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed Automatic (Torque Converter)',
         viskositas_oli = '0W-20 Full Synthetic',
         standar_oli = 'API SP / ILSAC GF-6A',
         kapasitas_oli = '3.1 L (dengan filter)',
         oli_transmisi = 'Suzuki Genuine ATF AW-1 (± 5.2 L total)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.8 L',
         tipe_power_steering = 'Elektrik (EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '195/55 R16',
         tipe_aki = 'NS60L / 46B24L (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6852`,
      [COOLANT_SUZUKI_BLUE, ICE_TRAKSI]
    );

    // 2. Baleno Next G (6853)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '2003–2007',
         kategori = 'Sedan',
         kode_mesin = 'M15A 1.5L 4-Silinder DOHC VVT (100 PS / 133 Nm)',
         kapasitas_cc = '1490 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed Automatic',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         standar_oli = 'API SN / SP',
         kapasitas_oli = '3.9 L (dengan filter)',
         oli_transmisi = 'MT: SAE 75W-90 GL-4 (± 2.2 L) / AT: ATF Dexron III / Suzuki ATF 3317',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.2 L',
         tipe_power_steering = 'Elektrik (EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '195/55 R15',
         tipe_aki = 'NS60 / 46B24R (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6853`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    // 3. Neo Baleno (6858)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '2008–2010',
         kategori = 'Sedan',
         kode_mesin = 'M15A 1.5L 4-Silinder DOHC VVT (100 PS / 133 Nm)',
         kapasitas_cc = '1490 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed Automatic / 5-speed Manual',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         standar_oli = 'API SN / SP',
         kapasitas_oli = '3.9 L (dengan filter)',
         oli_transmisi = 'AT: Suzuki ATF 3317 / Mobil ATF 3309 / MT: SAE 75W-90 GL-4',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.2 L',
         tipe_power_steering = 'Elektrik (EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '195/65 R15',
         tipe_aki = 'NS60 / 46B24R (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6858`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    // 4. Celerio (6854)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '2015–2017',
         kategori = 'City Car',
         kode_mesin = 'K10B 1.0L 3-Silinder DOHC 12V (68 PS / 90 Nm)',
         kapasitas_cc = '998 cc',
         tipe_transmisi = 'CVT',
         detail_transmisi = 'CVT / 5-speed Manual (FWD)',
         viskositas_oli = '0W-20 / 5W-30 Full Synthetic',
         standar_oli = 'API SN / SP, ILSAC GF-5 / GF-6A',
         kapasitas_oli = '2.9 L (dengan filter)',
         oli_transmisi = 'CVT: Suzuki CVT Green 2 (± 3.5 L) / MT: SAE 75W-80 GL-4 (± 1.5 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.2 L',
         tipe_power_steering = 'Elektrik (EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '165/65 R14',
         tipe_aki = 'NS40ZL / 34B19L (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6854`,
      [COOLANT_SUZUKI_BLUE, ICE_TRAKSI]
    );

    // 5. Ciaz (6859)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '2015–2018',
         kategori = 'Sedan',
         kode_mesin = 'K14B 1.4L 4-Silinder DOHC VVT (92 PS / 130 Nm)',
         kapasitas_cc = '1373 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed Automatic / 5-speed Manual',
         viskositas_oli = '0W-20 / 5W-30 Full Synthetic',
         standar_oli = 'API SN / SP, ILSAC GF-5 / GF-6A',
         kapasitas_oli = '3.1 L (dengan filter)',
         oli_transmisi = 'AT: Suzuki ATF AW-1 (± 5.2 L) / MT: SAE 75W-80 GL-4 (± 1.5 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.8 L',
         tipe_power_steering = 'Elektrik (EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '195/55 R16',
         tipe_aki = 'NS40ZL / 38B19L (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6859`,
      [COOLANT_SUZUKI_BLUE, ICE_TRAKSI]
    );

    // 6. Ertiga Diesel Hybrid SHVS (6878)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Ertiga Diesel Hybrid (DDiS SHVS)',
         tahun = '2017–2018',
         kategori = 'MPV',
         bahan_bakar = 'Diesel',
         kode_mesin = 'D13A 1.3L 4-Silinder DOHC VGT Common-Rail Diesel + SHVS Mild Hybrid (89 PS / 200 Nm)',
         kapasitas_cc = '1248 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (Hanya MT — FWD)',
         viskositas_oli = '5W-30 Full Synthetic (ACEA C2/C3)',
         standar_oli = 'ACEA C2 / C3 / API CF-4 / CI-4',
         kapasitas_oli = '3.2 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 75W-80 / 75W-90 API GL-4 (± 2.0 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.5 L',
         tipe_power_steering = 'Elektrik (EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '185/65 R15',
         tipe_aki = 'DIN 55 / LN2 EFB (70Ah — Khusus Diesel SHVS)',
         baterai_traksi = 'Aki 12V High-Capacity EFB 70Ah (Sistem Mild Hybrid SHVS ISG)',
         updated_at = NOW()
       WHERE id = 6878`,
      [COOLANT_SUZUKI_BLUE]
    );

    // 7. Ertiga Sport (6880) — K15B NA 5MT / 4AT (bukan CVT, bukan Turbo!)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '2019–2022',
         kode_mesin = 'K15B 1.5L 4-Silinder DOHC VVT (104.7 PS / 138 Nm)',
         kapasitas_cc = '1462 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed Automatic / 5-speed Manual (FWD)',
         oli_transmisi = 'AT: Suzuki ATF AW-1 (± 5.2 L) / MT: SAE 75W-80 GL-4 (± 1.5 L)',
         updated_at = NOW()
       WHERE id = 6880`
    );

    // 8. Mega Carry Pick Up (6885) — G15A 1.5L (bukan K15B!)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '2011–2019',
         kode_mesin = 'G15A 1.5L 4-Silinder SOHC 16V MPI (92.4 PS / 126 Nm)',
         kapasitas_cc = '1493 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (RWD)',
         viskositas_oli = '10W-40 / 5W-30',
         kapasitas_oli = '4.0 L (dengan filter)',
         updated_at = NOW()
       WHERE id = 6885`
    );

    // 9. SX4 S-Cross (6216, 6625, 6626) -> M15A 1.5L (109 PS, 6AT / 5MT)
    await client.query(
      `UPDATE kendaraan SET
         kode_mesin = 'M15A 1.5L 4-Silinder DOHC VVT (109 PS / 138 Nm)',
         kapasitas_cc = '1491 cc',
         detail_transmisi = '6-speed Automatic + Paddle Shift (FWD)',
         oli_transmisi = 'Suzuki Genuine ATF AW-1 (± 6.0 L total)',
         updated_at = NOW()
       WHERE id IN (6216, 6625)`
    );
    await client.query(
      `UPDATE kendaraan SET
         kode_mesin = 'M15A 1.5L 4-Silinder DOHC VVT (109 PS / 138 Nm)',
         kapasitas_cc = '1491 cc',
         detail_transmisi = '5-speed Manual (FWD)',
         updated_at = NOW()
       WHERE id = 6626`
    );

    // 10. Karimun Kotak (6855) — 1999–2006 F10A 1.0L 5MT
    await client.query(
      `UPDATE kendaraan SET
         model = 'Karimun Kotak (SL410R)',
         tahun = '1999–2006',
         kategori = 'City Car',
         kode_mesin = 'F10A 1.0L 4-Silinder SOHC Karburator (55 PS / 78 Nm)',
         kapasitas_cc = '970 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (FWD)',
         viskositas_oli = '10W-40 / 15W-40 / 20W-50',
         standar_oli = 'API SJ / SL / SN',
         kapasitas_oli = '3.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 75W-90 / 80W-90 API GL-4 (± 2.0 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.2 L',
         tipe_power_steering = 'Elektrik (EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '165/65 R13',
         tipe_aki = 'NS40ZL / 34B19L (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6855`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    // 11. Katana (6887) — 1986–2006 SJ410 F10A 1.0L 4x2 5MT
    await client.query(
      `UPDATE kendaraan SET
         model = 'Katana (SJ410)',
         tahun = '1986–2006',
         kategori = 'SUV Off-road',
         kode_mesin = 'F10A 1.0L 4-Silinder SOHC Karburator (50 PS / 75 Nm)',
         kapasitas_cc = '970 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (4x2 RWD)',
         viskositas_oli = '15W-40 / 20W-50',
         standar_oli = 'API SG / SJ / SL',
         kapasitas_oli = '3.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 1.5 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.5 L',
         tipe_power_steering = 'Hidrolik (GX) / Manual Non-PS (DX)',
         fluida_power_steering = 'ATF Dexron II / III (untuk tipe GX)',
         ukuran_ban = '195/80 R15',
         tipe_aki = 'NS40Z (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6887`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    // 12. Jimny 5-Door (6863) -> 2024–sekarang JC74
    await client.query(
      `UPDATE kendaraan SET
         model = 'Jimny 5-Door (JC74)',
         tahun = '2024–sekarang',
         kode_mesin = 'K15B 1.5L 4-Silinder DOHC VVT (102 PS / 130 Nm)',
         kapasitas_cc = '1462 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed Automatic / 5-speed Manual (ALLGRIP Pro 4x4 + Low Range)',
         updated_at = NOW()
       WHERE id = 6863`
    );

    // 13. Jimny JB30 (6864) -> Jimny SJ410 / Sierra 4x4
    await client.query(
      `UPDATE kendaraan SET
         model = 'Jimny SJ410 / Sierra 4x4',
         tahun = '1982–2005',
         kategori = 'SUV Off-road',
         kode_mesin = 'F10A 1.0L 4-Silinder SOHC Karburator (50 PS / 75 Nm)',
         kapasitas_cc = '970 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '4-speed / 5-speed Manual (Part-Time 4x4 + Transfer Case)',
         viskositas_oli = '15W-40 / 20W-50',
         standar_oli = 'API SG / SJ / SL',
         kapasitas_oli = '3.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 1.5 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.5 L',
         tipe_power_steering = 'Manual (Non-PS)',
         fluida_power_steering = 'Tidak menggunakan fluida',
         ukuran_ban = '195/80 R15',
         tipe_aki = 'NS40Z (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6864`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    // 14. Super Carry ST100 (6886) & Carry ST20 (6884)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Super Carry 1.0 (ST100 Extra)',
         tahun = '1983–2009',
         kategori = 'Pickup/Minibus',
         kode_mesin = 'F10A 1.0L 4-Silinder SOHC Karburator (50 PS / 75 Nm)',
         kapasitas_cc = '970 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (RWD)',
         viskositas_oli = '15W-40 / 20W-50',
         standar_oli = 'API SG / SJ / SL',
         kapasitas_oli = '3.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 1.3 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.5 L',
         tipe_power_steering = 'Manual (Non-PS)',
         fluida_power_steering = 'Tidak menggunakan fluida',
         ukuran_ban = '165/80 R13',
         tipe_aki = 'NS40Z (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6886`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Carry ST20 (Truntung)',
         tahun = '1977–1983',
         kategori = 'Pickup/Minibus',
         kode_mesin = 'LJ50 0.55L 3-Silinder 2-Tak (33 PS / 53 Nm)',
         kapasitas_cc = '539 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '4-speed Manual (RWD)',
         viskositas_oli = 'Oli Samping 2-Tak (JASO FC/FD — Mesin 2-Tak)',
         standar_oli = 'JASO FB / FC / FD (2-Stroke)',
         kapasitas_oli = 'Tangki Oli Samping (± 1.5 L)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 1.2 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.0 L',
         tipe_power_steering = 'Manual (Non-PS)',
         fluida_power_steering = 'Tidak menggunakan fluida',
         ukuran_ban = '5.00-10 / 145 R10',
         tipe_aki = 'NS40 (32Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6884`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    // 15. Amenity (6873) & Esteem (6860)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Forsa Amenity / Eleny (SF413)',
         tahun = '1990–1992',
         kategori = 'Hatchback',
         kode_mesin = 'G13B 1.3L 4-Silinder SOHC Karburator (73 PS / 100 Nm)',
         kapasitas_cc = '1298 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (FWD)',
         viskositas_oli = '10W-40 / 15W-40 / 20W-50',
         standar_oli = 'API SG / SJ / SL',
         kapasitas_oli = '3.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 75W-90 / 80W-90 API GL-4 (± 2.4 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.5 L',
         tipe_power_steering = 'Manual (Non-PS)',
         fluida_power_steering = 'Tidak menggunakan fluida',
         ukuran_ban = '165/70 R13',
         tipe_aki = 'NS40ZL (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6873`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Esteem 1.3 / 1.6 GT',
         tahun = '1991–1996',
         kategori = 'Sedan',
         kode_mesin = 'G13B 1.3L SOHC (73 PS) / G16B 1.6L SOHC 16V (95 PS)',
         kapasitas_cc = '1298 cc / 1590 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (FWD)',
         viskositas_oli = '10W-40 / 15W-40 / 20W-50',
         standar_oli = 'API SG / SJ / SL',
         kapasitas_oli = '3.5 – 4.0 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 75W-90 / 80W-90 API GL-4 (± 2.4 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.8 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         ukuran_ban = '175/70 R13 / 185/60 R14',
         tipe_aki = 'NS40ZL / NS60L (35Ah–45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6860`,
      [COOLANT_SUZUKI_GREEN, ICE_TRAKSI]
    );

    // 16. Hapus 6 duplikat aman Suzuki (cek differential dulu)
    const toDelete = [
      6874, // APV (duplikat 6204/6627/6628)
      6875, // APV Arena (duplikat 6204/6627/6628)
      6857, // Karimun Wagon R (duplikat 6629)
      6866, // Jimny JB74 (duplikat 6212 Jimny 2019-Sekarang)
      6882, // Carry Futura (duplikat 6205)
      6871  // SX4 S-Cross (Belum terverifikasi, duplikat 6625/6626)
    ];
    const diffCheck = await client.query(
      'SELECT kendaraan_id, COUNT(*)::int AS cnt FROM kendaraan_differential WHERE kendaraan_id = ANY($1::int[]) GROUP BY kendaraan_id',
      [toDelete]
    );
    if (diffCheck.rows.length > 0) {
      throw new Error('Abort: ada differential pada ID yang akan dihapus: ' + JSON.stringify(diffCheck.rows));
    }
    const delRes = await client.query('DELETE FROM kendaraan WHERE id = ANY($1::int[]) RETURNING id, model', [toDelete]);
    console.log(`Dihapus ${delRes.rowCount} duplikat Suzuki.`);

    // 17. Tambahkan Escudo 2.0 / XL-7 V6 (2001–2006)
    const existsEsc = await client.query(
      "SELECT id FROM kendaraan WHERE merek ILIKE 'suzuki' AND model ILIKE 'Escudo 2.0 / XL-7 V6'"
    );
    let inserted = 0;
    if (!existsEsc.rows.length) {
      await client.query(
        `INSERT INTO kendaraan
           (merek, model, tahun, kategori, bahan_bakar, kode_mesin,
            kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli,
            standar_oli, kapasitas_oli, oli_transmisi,
            tipe_coolant, kapasitas_coolant,
            tipe_power_steering, fluida_power_steering,
            tipe_sistem_rem, minyak_rem, ukuran_ban, merek_ban_oem, tekanan_ban,
            tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26)`,
        [
          'SUZUKI',
          'Escudo 2.0 / XL-7 V6',
          '2001–2006',
          'SUV',
          'Bensin',
          'J20A 2.0L 4-Silinder DOHC (128 PS) / H25A 2.5L V6 DOHC (158 PS)',
          '1995 cc / 2493 cc',
          'AT',
          '4-speed Automatic / 5-speed Manual (RWD)',
          '5W-30 / 10W-40 Synthetic',
          'API SN / SP',
          '5.2 L (J20A) / 5.5 L (H25A V6)',
          'AT: ATF Dexron III (± 6.0 L) / MT: SAE 75W-90 GL-4 (± 1.8 L)',
          COOLANT_SUZUKI_GREEN,
          '± 6.5 – 7.5 L',
          'Hidrolik',
          'ATF Dexron III',
          'Depan: Ventilated Disc, Belakang: Drum',
          'DOT 3 / DOT 4',
          '235/60 R16',
          'Bridgestone Dueler / Dunlop',
          'Depan: 30 PSI, Belakang: 30 PSI',
          '55D23L / NS60L (60Ah)',
          'GS Astra / Yuasa',
          ICE_TRAKSI,
          '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX7 10W-40 / HX8 5W-30, Mobil Super 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Shell Spirax S3 ATF MD3, Castrol Transmax Dex III</div><div class="rek-item"><strong>Coolant:</strong> Suzuki LLC Green / SLLC Blue, Prestone Ready-to-Use</div>'
        ]
      );
      inserted++;
    }

    const totalSuzuki = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'suzuki'");
    const unverified = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'suzuki' AND (kode_mesin ILIKE '%Belum terverifikasi%' OR tipe_transmisi ILIKE '%Belum terverifikasi%')");

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model Suzuki baru, 18 data diperbaiki, ${delRes.rowCount} duplikat dihapus.`);
    console.log(`📦 Total data SUZUKI sekarang: ${totalSuzuki.rows[0].cnt} | Belum terverifikasi: ${unverified.rows[0].cnt}`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Error:', err);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

main();
