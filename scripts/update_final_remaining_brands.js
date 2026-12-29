'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_TOYOTA_HYB = 'Mesin: Toyota Super Long Life Coolant (SLLC) Pink (P-OAT 50/50) | Inverter Hybrid: Toyota SLLC Pink (Sirkuit Terpisah)';
const COOLANT_TOYOTA_EV  = 'Toyota Super Long Life Coolant (SLLC) Pink / Low-Conductivity EV Coolant — Sirkuit Baterai HV & Inverter/Motor';
const COOLANT_ISUZU      = 'Isuzu Long Life Coolant (LLC) — Hijau / Merah (OAT / P-OAT 50/50, Heavy-Duty Anti-Kavitasi Diesel)';
const COOLANT_SUBARU     = 'Subaru Super Coolant — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
const ICE_TRAKSI         = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

const NEW_LEXUS_MODELS = [
  {
    merek: 'LEXUS', model: 'LM 350h (Gen 2 / AW10)', tahun: '2024–sekarang', kategori: 'MPV Premium', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'A25A-FXS 2.5L 4-Silinder Dynamic Force + Dual Motor E-Four (250 PS)', kapasitas_cc: '2487 cc',
    tipe_transmisi: 'CVT', detail_transmisi: 'e-CVT (Lexus Hybrid Drive E-Four AWD)',
    viskositas_oli: '0W-16 / 0W-20 Full Synthetic', standar_oli: 'API SP / ILSAC GF-6B', kapasitas_oli: '4.5 L (dengan filter)',
    oli_transmisi: 'Toyota/Lexus Genuine ATF WS (± 4.2 L)',
    tipe_coolant: COOLANT_TOYOTA_HYB, kapasitas_coolant: 'Mesin ± 7.5 L | Sirkuit Inverter/HV ± 2.2 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative Braking', minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '225/55 R19', merek_ban_oem: 'Dunlop SP Sport Maxx / Yokohama', tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI',
    tipe_aki: 'LN2 / DIN 60 (12V Auxiliary — di bagasi)', merek_aki_oem: 'GS Yuasa / Panasonic',
    baterai_traksi: 'Ni-MH (Bipolar) 1.2 kWh (201.6V) — Lexus Hybrid Drive, Pendingin Udara',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota/Lexus 0W-16/0W-20, Mobil 1 0W-20</div><div class="rek-item"><strong>Coolant:</strong> Toyota/Lexus SLLC Pink, Aisin SLLC Pink</div>'
  },
  {
    merek: 'LEXUS', model: 'LBX (1.5 Hybrid)', tahun: '2024–sekarang', kategori: 'SUV Compact', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'M15A-FXE 1.5L 3-Silinder Dynamic Force Atkinson + Motor Listrik (136 PS)', kapasitas_cc: '1490 cc',
    tipe_transmisi: 'CVT', detail_transmisi: 'e-CVT (Lexus Hybrid Drive, FWD)',
    viskositas_oli: '0W-16 / 0W-20 Full Synthetic', standar_oli: 'API SP / ILSAC GF-6B', kapasitas_oli: '3.6 L (dengan filter)',
    oli_transmisi: 'Toyota/Lexus Genuine ATF WS / e-Transaxle Fluid TE',
    tipe_coolant: COOLANT_TOYOTA_HYB, kapasitas_coolant: 'Mesin ± 5.2 L | Sirkuit Inverter/HV ± 1.5 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc + Regenerative', minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '225/55 R18', merek_ban_oem: 'Yokohama / Dunlop', tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: 'LN0 / LN1 (12V Auxiliary)', merek_aki_oem: 'GS Yuasa / Panasonic',
    baterai_traksi: 'Ni-MH (Bipolar) 1.0 kWh (201.6V) — Pendingin Udara',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota/Lexus 0W-16/0W-20, Mobil 1 0W-20</div><div class="rek-item"><strong>Coolant:</strong> Toyota/Lexus SLLC Pink, Aisin SLLC Pink</div>'
  },
  {
    merek: 'LEXUS', model: 'RZ 450e Luxury (AWD)', tahun: '2023–sekarang', kategori: 'SUV', bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual PMSM DIRECT4 AWD 230 kW (313 PS / 435 Nm) — Platform e-TNGA', kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear AWD (eAxle DIRECT4)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Lexus/Toyota e-Transaxle Fluid TE (± 1.5 L per eAxle)',
    tipe_coolant: COOLANT_TOYOTA_EV, kapasitas_coolant: '± 10.5 – 12.0 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative Braking', minyak_rem: 'DOT 4 (Low Viscosity)',
    ukuran_ban: '235/50 R20 (Depan) / 255/45 R20 (Belakang)', merek_ban_oem: 'Dunlop SP Sport Maxx / Bridgestone', tekanan_ban: 'Depan: 36 PSI, Belakang: 36 PSI',
    tipe_aki: 'LN1 / DIN 45 (12V Auxiliary)', merek_aki_oem: 'GS Yuasa',
    baterai_traksi: 'Lithium-ion (NMC Panasonic/PPES) 71.4 kWh (355V) — Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> Prestone DOT 4, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Toyota/Lexus Genuine EV/SLLC Coolant</div>'
  },
  {
    merek: 'LEXUS', model: 'UX 300e', tahun: '2020–sekarang', kategori: 'SUV Compact', bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM FWD 150 kW (204 PS / 300 Nm) — Platform GA-C EV', kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV, FWD)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Toyota/Lexus Genuine ATF WS / e-Transaxle Fluid TE (± 1.4 L)',
    tipe_coolant: COOLANT_TOYOTA_EV, kapasitas_coolant: '± 4.5 L (Sirkuit Inverter & Motor; Baterai HV berpendingin udara AC)',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc + Regenerative', minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '215/60 R17 / 225/50 R18', merek_ban_oem: 'Michelin / Dunlop', tekanan_ban: 'Depan: 36 PSI, Belakang: 36 PSI',
    tipe_aki: 'LN1 / 34B19L (12V Auxiliary)', merek_aki_oem: 'GS Yuasa',
    baterai_traksi: 'Lithium-ion (NMC) 54.3 kWh (2020–2022) / 72.8 kWh (2023+) — Pendingin Udara Kabin/AC',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> Prestone DOT 4, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Toyota/Lexus Genuine SLLC Pink</div>'
  },
  {
    merek: 'LEXUS', model: 'ES 300h (XZ10)', tahun: '2019–sekarang', kategori: 'Sedan Premium', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'A25A-FXS 2.5L 4-Silinder Dynamic Force Atkinson + Motor Listrik (218 PS)', kapasitas_cc: '2487 cc',
    tipe_transmisi: 'CVT', detail_transmisi: 'e-CVT (Lexus Hybrid Drive, FWD)',
    viskositas_oli: '0W-16 / 0W-20 Full Synthetic', standar_oli: 'API SP / ILSAC GF-6B', kapasitas_oli: '4.5 L (dengan filter)',
    oli_transmisi: 'Toyota/Lexus Genuine ATF WS (± 4.0 L)',
    tipe_coolant: COOLANT_TOYOTA_HYB, kapasitas_coolant: 'Mesin ± 6.8 L | Sirkuit Inverter/HV ± 1.8 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc + Regenerative', minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '235/45 R18', merek_ban_oem: 'Michelin Primacy / Bridgestone Turanza', tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI',
    tipe_aki: 'LN2 / DIN 60 (12V Auxiliary — di bagasi)', merek_aki_oem: 'GS Yuasa / Panasonic',
    baterai_traksi: 'Ni-MH 1.6 kWh (244.8V) / Lithium-ion 1.0 kWh (259V) — Pendingin Udara',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota/Lexus 0W-16/0W-20, Mobil 1 0W-20</div><div class="rek-item"><strong>Coolant:</strong> Toyota/Lexus SLLC Pink, Aisin SLLC Pink</div>'
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // ── ISUZU (5 unverified) ────────────────────────────────────────────────
    await client.query(`UPDATE kendaraan SET tahun='1983–1989', kategori='Sedan', kode_mesin='4FC1 2.0L 4-Silinder Diesel / 4ZC1 2.0L Bensin', kapasitas_cc='1995 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual (FWD)', viskositas_oli='15W-40 Diesel', standar_oli='API CD / CF-4', kapasitas_oli='5.0 L', oli_transmisi='Manual: SAE 80W-90 GL-4', tipe_coolant=$1, kapasitas_coolant='± 7.0 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7231`, [COOLANT_ISUZU, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='1985–1993', kategori='Sedan', kode_mesin='4EC1 1.5L 4-Silinder Diesel / Turbo Diesel (67–76 PS)', kapasitas_cc='1488 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual (FWD)', viskositas_oli='15W-40 Diesel', standar_oli='API CD / CF-4', kapasitas_oli='4.3 L', oli_transmisi='Manual: SAE 75W-90 / 80W-90 GL-4', tipe_coolant=$1, kapasitas_coolant='± 6.0 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7232`, [COOLANT_ISUZU, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET model='Traga Euro 4 (Pick Up / Box)', tahun='2018–sekarang', kategori='Pickup', kode_mesin='4JA1-CR 2.5L 4-Silinder Common-Rail Turbo Diesel Euro 4 (80 PS / 191 Nm)', kapasitas_cc='2499 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual (RWD)', viskositas_oli='15W-40 / 10W-40 Diesel (API CI-4 / CK-4)', standar_oli='API CI-4 / CK-4', kapasitas_oli='5.5 L', oli_transmisi='Manual: SAE 80W-90 API GL-4 (± 2.2 L)', tipe_coolant=$1, kapasitas_coolant='± 8.5 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7249`, [COOLANT_ISUZU, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET model='Elf Euro 4 (NLR / NMR / NPS Series)', tahun='2022–sekarang', kategori='Pickup', kode_mesin='4JJ1-TCC 3.0L / 4HL1-TCS 4.8L Common-Rail Turbo Diesel Euro 4 (120–150 PS)', kapasitas_cc='2999 / 4778 cc', tipe_transmisi='Manual', detail_transmisi='5-speed / 6-speed Heavy-Duty Manual (RWD / 4x4 NPS)', viskositas_oli='15W-40 Heavy-Duty Diesel (API CI-4 / CK-4)', standar_oli='API CI-4 / CK-4 / JASO DH-2', kapasitas_oli='8.5 – 11.5 L', oli_transmisi='Manual: SAE 80W-90 API GL-4 (± 3.5 L)', tipe_coolant=$1, kapasitas_coolant='± 13.0 – 15.0 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7250`, [COOLANT_ISUZU, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET model='Giga Euro 4 (FVR / FVM / FVZ / GXZ Series)', tahun='2022–sekarang', kategori='Pickup', kode_mesin='6HK1-TCN / 6HK1-TCS 7.8L 6-Silinder Common-Rail Turbo Diesel Euro 4 (245–285 PS)', kapasitas_cc='7790 cc', tipe_transmisi='Manual', detail_transmisi='6-speed / 9-speed Eaton/ZF Heavy-Duty Manual (RWD / 6x4)', viskositas_oli='15W-40 Heavy-Duty Diesel (API CI-4 / CK-4)', standar_oli='API CI-4 / CK-4 / JASO DH-2', kapasitas_oli='19.5 – 22.0 L', oli_transmisi='Manual: SAE 80W-90 API GL-4 (± 8.5 L)', tipe_coolant=$1, kapasitas_coolant='± 22.0 – 26.0 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7251`, [COOLANT_ISUZU, ICE_TRAKSI]);

    // ── SUBARU (4 unverified) ───────────────────────────────────────────────
    await client.query(`UPDATE kendaraan SET tahun='2008–2023 (GH / GJ / GK)', kategori='Hatchback/Sedan', kode_mesin='EL15 1.5L / FB20 2.0L 4-Silinder Boxer DOHC (110–156 PS)', kapasitas_cc='1498 / 1995 cc', tipe_transmisi='CVT', detail_transmisi='Lineartronic CVT / 5-speed Manual (Symmetrical AWD)', viskositas_oli='0W-20 / 5W-30 Full Synthetic', standar_oli='API SP / ILSAC GF-6A', kapasitas_oli='4.8 L', oli_transmisi='Subaru Lineartronic CVTF-II (± 7.5 L total) / MT: 75W-90 GL-5', tipe_coolant=$1, kapasitas_coolant='± 7.0 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7486`, [COOLANT_SUBARU, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2008–2014 (GR / GV / GE)', kategori='Sedan/Hatchback', kode_mesin='EJ255 2.5L 4-Silinder Boxer Turbo DOHC 16V (265 PS / 331 Nm)', kapasitas_cc='2457 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual (Symmetrical AWD + Viscous Center LSD)', viskositas_oli='5W-30 / 5W-40 Full Synthetic', standar_oli='API SN / SP / ACEA A3/B4', kapasitas_oli='4.3 L', oli_transmisi='Manual: SAE 75W-90 API GL-5 (± 3.5 L)', tipe_coolant=$1, kapasitas_coolant='± 7.7 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7487`, [COOLANT_SUBARU, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2014–2020 (VM4)', kategori='Sedan/Wagon', kode_mesin='FB16 1.6L 4-Silinder DIT Boxer Turbo (170 PS / 250 Nm)', kapasitas_cc='1600 cc', tipe_transmisi='CVT', detail_transmisi='Lineartronic CVT (6-Speed Manual Mode, Symmetrical AWD)', viskositas_oli='0W-20 / 5W-30 Full Synthetic', standar_oli='API SP / ILSAC GF-6A', kapasitas_oli='4.8 L', oli_transmisi='Subaru High-Torque Lineartronic CVTF (± 8.0 L total)', tipe_coolant=$1, kapasitas_coolant='± 7.5 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7499`, [COOLANT_SUBARU, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2006–2014 (WX)', kategori='SUV 7-seat', kode_mesin='EZ30 3.0L (245 HP) / EZ36 3.6L Flat-6 Boxer DOHC (256 HP)', kapasitas_cc='3000 / 3630 cc', tipe_transmisi='AT', detail_transmisi='5-speed SportShift Automatic (Symmetrical AWD)', viskositas_oli='5W-30 Full Synthetic', standar_oli='API SN / SP / ILSAC GF-5', kapasitas_oli='6.5 L', oli_transmisi='Subaru ATF-HP (± 9.5 L total)', tipe_coolant=$1, kapasitas_coolant='± 9.5 L', baterai_traksi=$2, updated_at=NOW() WHERE id=7501`, [COOLANT_SUBARU, ICE_TRAKSI]);

    // ── VINFAST (3 EV mobil di-upgrade + 3 skuter listrik roda 2 dihapus) ───
    await client.query(`UPDATE kendaraan SET tahun='2025–sekarang', kode_mesin='PMSM FWD 150 kW (Eco, 201 HP) / Dual Motor AWD 260 kW (Plus, 349 HP / 500 Nm)', kapasitas_cc='N/A (Motor Listrik)', tipe_transmisi='AT', detail_transmisi='Single-Speed Reduction Gear (FWD / AWD EV)', updated_at=NOW() WHERE id=7584`);
    await client.query(`UPDATE kendaraan SET tahun='2025–sekarang', kode_mesin='PMSM FWD 150 kW (201 HP / 280 Nm) — 7-Seater Commercial MPV EV', kapasitas_cc='N/A (Motor Listrik)', tipe_transmisi='AT', detail_transmisi='Single-Speed Reduction Gear (EV)', updated_at=NOW() WHERE id=7586`);
    await client.query(`UPDATE kendaraan SET tahun='2025–sekarang', kode_mesin='Dual PMSM AWD (Mid-Size Electric Pickup Concept)', kapasitas_cc='N/A (Motor Listrik)', tipe_transmisi='AT', detail_transmisi='Single-Speed Reduction Gear AWD (EV)', updated_at=NOW() WHERE id=7587`);
    // Hapus 3 entri skuter listrik roda 2 VinFast (Evo, Feliz II, Viper) yang salah masuk ke DB mobil
    const delScooter = await client.query('DELETE FROM kendaraan WHERE id IN (7588, 7589, 7590) RETURNING id, model');
    console.log(`Dihapus ${delScooter.rowCount} entri motor listrik roda-2 VinFast (Evo, Feliz II, Viper).`);

    // ── BMW EV (2 sisa generic_ev) ──────────────────────────────────────────
    await client.query(`UPDATE kendaraan SET kode_mesin='5th-Gen BMW eDrive Dual EESM AWD: 240 kW (326 HP / 630 Nm, xDrive40) / 385 kW (523 HP / 765 Nm, xDrive50) / 455 kW (619 HP / 1.100 Nm, M60)', updated_at=NOW() WHERE id=7081`);
    await client.query(`UPDATE kendaraan SET kode_mesin='5th-Gen BMW eDrive EESM: Single Motor FWD 150 kW (204 HP / 250 Nm, eDrive20) / Dual Motor AWD 230 kW (313 HP / 494 Nm, xDrive30)', updated_at=NOW() WHERE id=7082`);

    // ── LEXUS: perbaiki UX 250h (7363) & tambahkan 5 model resmi Indonesia ──
    await client.query(
      `UPDATE kendaraan SET
         model = 'UX 250h Luxury',
         bahan_bakar = 'Bensin + Listrik (Hybrid HEV / PHEV)',
         tipe_coolant = $1,
         kapasitas_coolant = 'Mesin ± 5.8 L | Sirkuit Inverter/HV ± 1.6 L',
         baterai_traksi = 'Ni-MH 1.4 kWh (216V) — Lexus Hybrid Drive, Pendingin Udara',
         updated_at = NOW()
       WHERE id = 7363`,
      [COOLANT_TOYOTA_HYB]
    );

    let inserted = 0;
    for (const v of NEW_LEXUS_MODELS) {
      const exists = await client.query('SELECT id FROM kendaraan WHERE merek ILIKE $1 AND model ILIKE $2 LIMIT 1', [v.merek, v.model]);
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

    const globalCheck = await client.query(`
      SELECT
        COUNT(*)::int AS total_kendaraan,
        COUNT(DISTINCT merek)::int AS total_merek,
        COUNT(*) FILTER (WHERE bahan_bakar = 'Bensin')::int AS bensin,
        COUNT(*) FILTER (WHERE bahan_bakar = 'Diesel')::int AS diesel,
        COUNT(*) FILTER (WHERE bahan_bakar ILIKE '%Hybrid%')::int AS hybrid,
        COUNT(*) FILTER (WHERE bahan_bakar ILIKE '%Listrik%' AND bahan_bakar NOT ILIKE '%Bensin%')::int AS listrik,
        COUNT(*) FILTER (WHERE kode_mesin ILIKE '%Belum terverifikasi%' OR tipe_transmisi ILIKE '%Belum terverifikasi%')::int AS unverified,
        COUNT(*) FILTER (WHERE kode_mesin ILIKE '%Torsi & tenaga sesuai varian%')::int AS generic_ev,
        COUNT(*) FILTER (WHERE tipe_coolant IS NULL OR TRIM(tipe_coolant) = '')::int AS missing_coolant,
        COUNT(*) FILTER (WHERE baterai_traksi IS NULL OR TRIM(baterai_traksi) = '')::int AS missing_traksi
      FROM kendaraan
    `);

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model Lexus baru, 13 data Isuzu/Subaru/VinFast/Lexus diperbaiki, 3 skuter roda-2 dihapus.`);
    console.table(globalCheck.rows);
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
