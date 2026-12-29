'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_NISSAN_BLUE  = 'Nissan Long Life Coolant L255N / L248 — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
const COOLANT_NISSAN_GREEN = 'Nissan Long Life Coolant L250 — Hijau (P-OAT 50/50)';
const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

const NEW_NISSAN_MODELS = [
  {
    merek: 'NISSAN',
    model: 'Leaf (ZE1)',
    tahun: '2021–sekarang',
    kategori: 'Hatchback',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'EM57 AC Synchronous Motor 110 kW (150 PS / 320 Nm) — FWD',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear (EV + e-Pedal Regenerative Braking)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Nissan Genuine Matic S ATF (EV Reduction Gear, ± 1.4 L)',
    tipe_coolant: 'Nissan Long Life Coolant L255N — Biru (P-OAT 50/50 — Sirkuit Inverter, Charger & Motor Listrik; Baterai HV berpendingin udara)',
    kapasitas_coolant: '± 3.7 L (Sirkuit Inverter & Motor)',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + e-Pedal Regenerative Braking',
    minyak_rem: 'DOT 3 / DOT 4 (Nissan Genuine)',
    ukuran_ban: '215/50 R17',
    merek_ban_oem: 'Dunlop Enasave EC300 / Michelin',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 36 PSI',
    tipe_aki: 'NS40ZL / 46B24L / LN1 (12V Auxiliary)',
    merek_aki_oem: 'GS Yuasa / Furukawa',
    baterai_traksi: 'Lithium-ion (NMC AESC) 40.0 kWh (350V) — Jarak Tempuh 311 km NEDC, Pendingin Udara Pasif',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> Prestone DOT 4, Motul DOT 4 LV</div><div class="rek-item"><strong>Aki (12V):</strong> GS Astra NS60L/LN1, Amaron Hi-Life</div><div class="rek-item"><strong>Coolant:</strong> Nissan L255N Blue, Aisin SLLC Blue</div>'
  },
  {
    merek: 'NISSAN',
    model: 'X-Trail (T32) 2.0 / 2.5 CVT',
    tahun: '2014–2021',
    kategori: 'SUV 7-seat',
    bahan_bakar: 'Bensin',
    kode_mesin: 'MR20DD 2.0L Direct Injection (144 PS) / QR25DE 2.5L (171 PS / 233 Nm)',
    kapasitas_cc: '1997 cc / 2488 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'X-Tronic CVT (7-Speed Manual Mode) / 6-speed MT (2.0 MT)',
    viskositas_oli: '0W-20 / 5W-30 Full Synthetic',
    standar_oli: 'API SN / SP, ILSAC GF-5 / GF-6A',
    kapasitas_oli: '3.8 L (MR20DD) / 4.6 L (QR25DE)',
    oli_transmisi: 'Nissan Genuine CVT Fluid NS-3 (± 4.5 L kuras / ± 7.8 L total)',
    tipe_coolant: COOLANT_NISSAN_BLUE,
    kapasitas_coolant: '± 7.0 – 7.5 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc (ABS + EBD + VDC)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '225/65 R17 (2.0) / 225/60 R18 (2.5) / 225/55 R19 (Facelift VL)',
    merek_ban_oem: 'Dunlop Grandtrek / Bridgestone / Yokohama',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: '55D23L / Q-85 (60Ah–65Ah)',
    merek_aki_oem: 'GS Yuasa / Hitachi',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 0W-20/5W-30, Mobil 1 5W-30, Nissan Genuine Oil 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Nissan CVT NS-3, Idemitsu CVTF Type N3, Aisin CFEx</div><div class="rek-item"><strong>Aki (Battery):</strong> GS Astra 55D23L / Q-85, Amaron 85D23L</div><div class="rek-item"><strong>Coolant:</strong> Nissan L255N Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'NISSAN',
    model: 'Grand Livina 1.5 CVT (L11)',
    tahun: '2013–2018',
    kategori: 'MPV',
    bahan_bakar: 'Bensin',
    kode_mesin: 'HR15DE 1.5L 4-Silinder DOHC Dual-Injector Dual CVTC (109 PS / 143 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'X-Tronic CVT (Jatco CVT7, FWD)',
    viskositas_oli: '5W-30 / 0W-20 Full Synthetic',
    standar_oli: 'API SN / SP, ILSAC GF-5 / GF-6A',
    kapasitas_oli: '3.0 L (dengan filter)',
    oli_transmisi: 'Nissan Genuine CVT Fluid NS-3 (± 3.5 L kuras / ± 6.5 L total)',
    tipe_coolant: COOLANT_NISSAN_BLUE,
    kapasitas_coolant: '± 5.5 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '185/65 R15',
    merek_ban_oem: 'Dunlop Enasave / Bridgestone',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 35 PSI',
    tipe_aki: 'NS40ZL / 34B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX8 5W-30, Mobil Super 5W-30, Idemitsu 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Nissan CVT NS-3, Idemitsu CVTF Type N3</div><div class="rek-item"><strong>Coolant:</strong> Nissan L255N Blue, Aisin SLLC Blue</div>'
  },
  {
    merek: 'NISSAN',
    model: 'March 1.5L (K13)',
    tahun: '2014–2017',
    kategori: 'City Car',
    bahan_bakar: 'Bensin',
    kode_mesin: 'HR15DE 1.5L 4-Silinder DOHC 16V CVTC (102 PS / 145 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '4-speed Automatic / 5-speed Manual (FWD)',
    viskositas_oli: '5W-30 / 10W-30 Synthetic',
    standar_oli: 'API SN / SP, ILSAC GF-5 / GF-6A',
    kapasitas_oli: '3.0 L (dengan filter)',
    oli_transmisi: 'AT: Nissan Matic D / Matic S (± 6.0 L total) / MT: SAE 75W-85 GL-4',
    tipe_coolant: COOLANT_NISSAN_BLUE,
    kapasitas_coolant: '± 4.8 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD + VDC)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '175/60 R15',
    merek_ban_oem: 'Bridgestone / Dunlop',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS40ZL / 34B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX8 5W-30, Mobil Super 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Nissan Matic D/S, Aisin AFW+</div><div class="rek-item"><strong>Coolant:</strong> Nissan L255N Blue, Aisin SLLC Blue</div>'
  },
  {
    merek: 'NISSAN',
    model: 'Navara Frontier (D40) 2.5 Diesel',
    tahun: '2008–2014',
    kategori: 'Pickup Double/Single Cabin',
    bahan_bakar: 'Diesel',
    kode_mesin: 'YD25DDTi 2.5L 4-Silinder DOHC Common-Rail VGS Turbo Intercooler (174 PS / 403 Nm)',
    kapasitas_cc: '2488 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '5-speed Automatic / 6-speed Manual (Part-Time 4WD)',
    viskositas_oli: '5W-30 / 10W-40 / 15W-40 Diesel Synthetic',
    standar_oli: 'API CI-4 / CJ-4 / CK-4',
    kapasitas_oli: '6.9 L (dengan filter)',
    oli_transmisi: 'AT: Nissan Genuine Matic J / Matic S (± 10.0 L total) / MT: SAE 75W-85 GL-4',
    tipe_coolant: COOLANT_NISSAN_BLUE,
    kapasitas_coolant: '± 9.5 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'Nissan PSF / ATF Dexron III',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '255/70 R16',
    merek_ban_oem: 'Bridgestone Dueler / Dunlop',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 35–42 PSI',
    tipe_aki: '80D26L / 95D31L (70Ah–80Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Rimula R5 E / Helix Diesel 10W-40, Mobil Delvac 1 5W-40, Pertamina Fastron Diesel</div><div class="rek-item"><strong>Transmisi:</strong> Nissan Matic S, Aisin AFW+</div><div class="rek-item"><strong>Coolant:</strong> Nissan L255N Blue, Aisin SLLC Blue</div>'
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Perbaiki Terrano (6844) -> WD21 Z24 2.4L 5MT (bukan CVT HR15DE!)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Terrano (WD21 — Spirit / Kingsroad / Grandroad)',
         tahun = '1995–2006',
         kategori = 'SUV Off-road',
         kode_mesin = 'Z24 2.4L 4-Silinder SOHC 8-Busi Karburator (118 PS / 185 Nm)',
         kapasitas_cc = '2389 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (RWD / 4WD)',
         viskositas_oli = '10W-40 / 15W-40 / 20W-50',
         standar_oli = 'API SJ / SL / SN',
         kapasitas_oli = '4.2 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 75W-90 / 80W-90 API GL-4 (± 2.4 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 8.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         ukuran_ban = '235/75 R15',
         tipe_aki = 'N70Z / 80D26R (70Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6844`,
      [COOLANT_NISSAN_GREEN, ICE_TRAKSI]
    );

    // 2. Perbaiki Sentra (6838) & Sunny (6839)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Sentra (B13 / B14 Genesis)',
         tahun = '1990–2001',
         kategori = 'Sedan',
         kode_mesin = 'GA16DE 1.6L 4-Silinder DOHC 16V EFI (110 PS / 145 Nm)',
         kapasitas_cc = '1597 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed Automatic (FWD)',
         viskositas_oli = '10W-40 / 15W-40',
         kapasitas_oli = '3.4 L (dengan filter)',
         oli_transmisi = 'MT: SAE 75W-90 GL-4 (± 2.8 L) / AT: Nissan Matic D / Dexron III',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         ukuran_ban = '175/70 R13 / 185/65 R14',
         tipe_aki = 'NS60 / 46B24R (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6838`,
      [COOLANT_NISSAN_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Sunny (B11 / B13)',
         tahun = '1986–2000',
         kategori = 'Sedan',
         kode_mesin = 'E13S / GA13DS 1.3L 4-Silinder Karburator (75 PS)',
         kapasitas_cc = '1270 cc / 1295 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (FWD)',
         viskositas_oli = '15W-40 / 20W-50',
         kapasitas_oli = '3.2 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 2.5 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.0 L',
         tipe_power_steering = 'Hidrolik / Manual (Non-PS)',
         fluida_power_steering = 'ATF Dexron II / III (untuk varian PS)',
         ukuran_ban = '165/80 R13',
         tipe_aki = 'NS40Z (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6839`,
      [COOLANT_NISSAN_GREEN, ICE_TRAKSI]
    );

    // 3. Perbaiki Terra (6246) -> YD25DDTi 2.5L (190 PS / 450 Nm, 7AT)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '2018–2023',
         kode_mesin = 'YD25DDTi 2.5L 4-Silinder DOHC VGS Turbo Intercooler (190 PS / 450 Nm)',
         kapasitas_cc = '2488 cc',
         detail_transmisi = '7-speed Automatic + Manual Mode (4x2 / 4x4)',
         oli_transmisi = 'Nissan Genuine Matic S ATF (± 9.5 L total)',
         updated_at = NOW()
       WHERE id = 6246`
    );

    // 4. Rapikan NV350 (6849) -> NV350 Urvan (E26, 2014–2020)
    await client.query(
      `UPDATE kendaraan SET
         model = 'NV350 Urvan (E26)',
         tahun = '2014–2020',
         updated_at = NOW()
       WHERE id = 6849`
    );

    // 5. Hapus 4 duplikat aman Nissan (cek differential dulu)
    const toDelete = [
      6240, // Livina (2019, salah tulis CVT; duplikat 6618/6619)
      6242, // March (duplikat 6616)
      6385, // March (1.2L) (duplikat 6616)
      6241  // X-Trail 2001-2007 (duplikat 6377 T30)
    ];
    const diffCheck = await client.query(
      'SELECT kendaraan_id, COUNT(*)::int AS cnt FROM kendaraan_differential WHERE kendaraan_id = ANY($1::int[]) GROUP BY kendaraan_id',
      [toDelete]
    );
    if (diffCheck.rows.length > 0) {
      // Hanya hapus yang diff_count = 0
      const blocked = new Set(diffCheck.rows.map(r => r.kendaraan_id));
      console.log('Melewati ID yang memiliki differential:', [...blocked]);
      const safeDelete = toDelete.filter(id => !blocked.has(id));
      if (safeDelete.length) {
        const delRes = await client.query('DELETE FROM kendaraan WHERE id = ANY($1::int[]) RETURNING id, model', [safeDelete]);
        console.log(`Dihapus ${delRes.rowCount} duplikat Nissan.`);
      }
    } else {
      const delRes = await client.query('DELETE FROM kendaraan WHERE id = ANY($1::int[]) RETURNING id, model', [toDelete]);
      console.log(`Dihapus ${delRes.rowCount} duplikat Nissan.`);
    }

    // 6. Insert 5 model/generasi Nissan Indonesia yang belum ada
    let inserted = 0;
    for (const v of NEW_NISSAN_MODELS) {
      const exists = await client.query(
        'SELECT id FROM kendaraan WHERE merek ILIKE $1 AND model ILIKE $2 LIMIT 1',
        [v.merek, v.model]
      );
      if (exists.rows.length > 0) continue;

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
          v.merek, v.model, v.tahun, v.kategori, v.bahan_bakar, v.kode_mesin,
          v.kapasitas_cc, v.tipe_transmisi, v.detail_transmisi, v.viskositas_oli,
          v.standar_oli, v.kapasitas_oli, v.oli_transmisi,
          v.tipe_coolant, v.kapasitas_coolant,
          v.tipe_power_steering, v.fluida_power_steering,
          v.tipe_sistem_rem, v.minyak_rem, v.ukuran_ban, v.merek_ban_oem, v.tekanan_ban,
          v.tipe_aki, v.merek_aki_oem, v.baterai_traksi, v.rekomendasi_aftermarket
        ]
      );
      inserted++;
    }

    const totalNissan = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'nissan'");
    const unverified = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'nissan' AND (kode_mesin ILIKE '%Belum terverifikasi%' OR tipe_transmisi ILIKE '%Belum terverifikasi%')");

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model Nissan baru, 5 data diperbaiki.`);
    console.log(`📦 Total data NISSAN sekarang: ${totalNissan.rows[0].cnt} | Belum terverifikasi: ${unverified.rows[0].cnt}`);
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
