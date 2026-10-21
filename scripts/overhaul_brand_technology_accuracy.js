'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function runOverhaul() {
  const client = await pool.connect();
  try {
    console.log('🚀 Memulai Audit & Overhaul Akurasi Teknologi Merek & Part Kompatibel...\n');
    await client.query('BEGIN');

    // ─────────────────────────────────────────────────────────────────────────
    // 1. STANDARISASI BAHAN BAKAR (Bersihkan template campuran teknologi)
    // ─────────────────────────────────────────────────────────────────────────
    console.log('--- 1. Menstandarisasi Nilai Kolom bahan_bakar ---');
    const b1 = await client.query(`
      UPDATE kendaraan
      SET bahan_bakar = 'Bensin', updated_at = NOW()
      WHERE bahan_bakar LIKE 'Bensin (MPI%'
    `);
    console.log(`   ✅ Diubah ke 'Bensin': ${b1.rowCount} record`);

    const b2 = await client.query(`
      UPDATE kendaraan
      SET bahan_bakar = 'Diesel', updated_at = NOW()
      WHERE bahan_bakar LIKE 'Diesel (CRDi%'
    `);
    console.log(`   ✅ Diubah ke 'Diesel': ${b2.rowCount} record`);

    // Koreksi kendaraan yang salah bahan bakar
    await client.query(`UPDATE kendaraan SET bahan_bakar = 'Diesel', updated_at = NOW() WHERE model ILIKE '%Taft%' OR id = 6782`);
    await client.query(`UPDATE kendaraan SET bahan_bakar = 'Bensin', updated_at = NOW() WHERE (model ILIKE '%Stepwgn%' AND merek = 'HONDA') OR id = 6801`);
    await client.query(`UPDATE kendaraan SET bahan_bakar = 'Bensin', updated_at = NOW() WHERE id = 7139`); // DFSK Gelora Bensin
    await client.query(`UPDATE kendaraan SET bahan_bakar = 'Bensin', updated_at = NOW() WHERE id = 7457`); // Proton Arena Bensin 4G15
    await client.query(`UPDATE kendaraan SET bahan_bakar = 'Bensin + Listrik (Hybrid HEV / PHEV)', updated_at = NOW() WHERE id = 7079`); // BMW i8 PHEV
    console.log('   ✅ Koreksi anomali tipe bahan bakar Taft, Stepwgn, Gelora, Arena, i8 selesai.');

    // ─────────────────────────────────────────────────────────────────────────
    // 2. OVERHAUL SPESIFIKASI BMW
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 2. Memperbarui Spesifikasi BMW (ATPM Eurokars / BMW Astra) ---');
    // BMW 218i Gran Coupe (F44)
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2020–sekarang (F44)',
        kode_mesin = 'BMW B38A15M0 1.5L 3-Silinder DOHC 12V TwinPower Turbo (Valvetronic & Double-VANOS)',
        kapasitas_cc = '1499 cc',
        viskositas_oli = '0W-20 / 0W-30 / 5W-30 (BMW Longlife-01 / LL-04 / LL-12 FE)',
        standar_oli = 'BMW Longlife-04 / LL-12 FE / LL-17 FE+ — Full Synthetic',
        kapasitas_oli = '4.25 L (Drain + Filter)',
        tipe_transmisi = 'Dual Clutch (DCT)',
        detail_transmisi = 'Getrag 7DCT300 7-Speed Steptronic Dual Clutch',
        oli_transmisi = 'BMW DCTF-1+ / Pentosin FFL-7 (Kapasitas: ±4.5 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        tipe_sistem_rem = 'Cakram Berventilasi (Depan & Belakang) + ABS + EBD + DSC',
        minyak_rem = 'DOT 4 Low Viscosity (BMW Genuine Brake Fluid)',
        ukuran_ban = '225/45 R17 (Sport) / 225/40 R18 (M Sport)',
        merek_ban_oem = 'Bridgestone Turanza T005 RFT / Michelin Primacy 4',
        tekanan_ban = '32 - 35 PSI (Depan) / 32 - 38 PSI (Belakang)',
        tipe_aki = 'AGM 70Ah / 80Ah (DIN LN3 / LN4)',
        merek_aki_oem = 'BMW Genuine AGM / Varta Silver Dynamic AGM',
        rekomendasi_aftermarket = 'Oli: Motul 8100 X-clean EFE 5W-30 / Shell Helix Ultra ECT C3 5W-30. Aki: Varta AGM LN3. Busi: NGK SILZKGR8B8S.',
        updated_at = NOW()
      WHERE id = 6986;
    `);

    // BMW 320i (G20) - Dynamic, Luxury, Sport
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2019–sekarang (G20)',
        kode_mesin = 'BMW B48B20 2.0L 4-Silinder TwinPower Turbo (Valvetronic & Double-VANOS)',
        kapasitas_cc = '1998 cc',
        viskositas_oli = '0W-20 / 5W-30 (BMW Longlife-04 / LL-17 FE+)',
        standar_oli = 'BMW Longlife-04 / LL-17 FE+ — Full Synthetic OEM',
        kapasitas_oli = '5.25 L (Drain + Filter)',
        tipe_transmisi = 'AT (Steptronic)',
        detail_transmisi = 'ZF 8HP51 8-Speed Steptronic Automatic',
        oli_transmisi = 'ZF LifeguardFluid 8 / BMW ATF 3+ (Kapasitas total: ±8.5 L, Drain: ±5.0 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        tipe_sistem_rem = 'Cakram Berventilasi Depan & Belakang + ABS + DSC',
        minyak_rem = 'DOT 4 Low Viscosity (BMW Genuine Brake Fluid)',
        ukuran_ban = '225/50 R17 (Dynamic) / 225/45 R18 depan & 255/40 R18 belakang (Sport)',
        merek_ban_oem = 'Michelin Pilot Sport 4 ZP / Pirelli Cinturato P7 RFT',
        tekanan_ban = '32 - 36 PSI',
        tipe_aki = 'AGM 80Ah / 90Ah (DIN LN4 / LN5)',
        merek_aki_oem = 'BMW Genuine AGM / Varta AGM LN4',
        rekomendasi_aftermarket = 'Oli: Castrol EDGE 5W-30 LL / Mobil 1 ESP 5W-30 / Motul Specific LL-04. Aki: Varta Silver Dynamic AGM 80Ah. Busi: Champion RERX4ZWYPB / NGK.',
        updated_at = NOW()
      WHERE id IN (6989, 6990, 6991);
    `);

    // BMW 430i & 730Li
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2020–sekarang (G22/G23)',
        kode_mesin = 'BMW B48B20 2.0L 4-Silinder High Output TwinPower Turbo (258 HP)',
        kapasitas_cc = '1998 cc',
        viskositas_oli = '0W-20 / 5W-30 (BMW Longlife-04 / LL-17 FE+)',
        standar_oli = 'BMW Longlife-04 / LL-17 FE+ — Full Synthetic',
        kapasitas_oli = '5.25 L (Drain + Filter)',
        tipe_transmisi = 'AT (Steptronic)',
        detail_transmisi = 'ZF 8HP51 8-Speed Steptronic Sport',
        oli_transmisi = 'ZF LifeguardFluid 8 (Kapasitas: ±8.5 L)',
        updated_at = NOW()
      WHERE id = 7000;

      UPDATE kendaraan SET
        tahun = '2016–2022 (G11/G12 Facelift)',
        kode_mesin = 'BMW B48B20 2.0L 4-Silinder TwinPower Turbo (258 HP)',
        kapasitas_cc = '1998 cc',
        viskositas_oli = '0W-30 / 5W-30 BMW Longlife-04 / LL-12 FE',
        standar_oli = 'BMW Longlife-04 / LL-12 FE — Full Synthetic',
        kapasitas_oli = '5.25 L (Drain + Filter)',
        tipe_transmisi = 'AT (Steptronic)',
        detail_transmisi = 'ZF 8HP75 8-Speed Steptronic Automatic',
        oli_transmisi = 'ZF LifeguardFluid 8 (Kapasitas: ±8.5 L)',
        updated_at = NOW()
      WHERE id = 7013;
    `);

    // BMW i8 Roadster PHEV
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2018–2020 (I15)',
        bahan_bakar = 'Bensin + Listrik (Hybrid HEV / PHEV)',
        kode_mesin = 'BMW B38K15T0 1.5L 3-Silinder Turbo (231 HP) + Motor Listrik eDrive (143 HP)',
        kapasitas_cc = '1499 cc (Mesin) + Baterai Li-ion 11.6 kWh',
        viskositas_oli = '0W-20 / 0W-30 BMW Longlife-12 FE / LL-04',
        standar_oli = 'BMW Longlife-12 FE / LL-04 — Full Synthetic',
        kapasitas_oli = '4.25 L (Drain + Filter)',
        tipe_transmisi = 'AT',
        detail_transmisi = 'Aisin 6-Speed Automatic (Roda Belakang) + 2-Speed Electric Axle (Roda Depan)',
        oli_transmisi = 'BMW ATF 6 / Aisin JWS 3309 (Belakang: ±4.0 L)',
        updated_at = NOW()
      WHERE id = 7079;
    `);

    // BMW X1 & X2 (sDrive 18i / xLine / M Sport)
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2019–sekarang (F48 LCI / U11)',
        kode_mesin = 'BMW B38A15 1.5L 3-Silinder TwinPower Turbo',
        kapasitas_cc = '1499 cc',
        viskositas_oli = '0W-20 / 5W-30 BMW Longlife-01 / LL-04',
        standar_oli = 'BMW Longlife-04 / LL-01 — Full Synthetic',
        kapasitas_oli = '4.25 L (Drain + Filter)',
        tipe_transmisi = 'Dual Clutch (DCT)',
        detail_transmisi = 'Getrag 7-Speed Steptronic Dual Clutch (7DCT300)',
        oli_transmisi = 'BMW DCTF-1+ (Kapasitas: ±4.5 L)',
        updated_at = NOW()
      WHERE id IN (7050, 7051, 7053);
    `);
    console.log('   ✅ Spesifikasi BMW berhasil diperbarui secara akurat.');

    // ─────────────────────────────────────────────────────────────────────────
    // 3. OVERHAUL SPESIFIKASI SUBARU (Boxer Engine Asli)
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 3. Memperbarui Spesifikasi Subaru (Boxer Engine ATPM Plaza Subaru) ---');
    // Crosstrek, Forester, XV
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2023–sekarang (GU)',
        kode_mesin = 'Subaru FB20D 2.0L 4-Silinder DOHC 16V Boxer Horizontally-Opposed Direct Injection',
        kapasitas_cc = '1995 cc',
        viskositas_oli = '0W-20 API SP / ILSAC GF-6A',
        standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic (Subaru Genuine Motor Oil)',
        kapasitas_oli = '4.8 L (Drain + Filter) / 4.4 L (tanpa filter)',
        tipe_transmisi = 'CVT (Lineartronic)',
        detail_transmisi = 'Lineartronic CVT 8-Speed Manual Mode (AWD Symmetrical)',
        oli_transmisi = 'Subaru Lineartronic CVT Fluid II / High Torque CVT Fluid (Kapasitas: ±8.0 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        tipe_sistem_rem = 'Cakram Berventilasi (Depan & Belakang) + ABS + EBD + VDC',
        minyak_rem = 'DOT 4 (Subaru Heavy Duty Brake Fluid)',
        ukuran_ban = '225/55 R18 (S EyeSight) / 225/60 R17',
        merek_ban_oem = 'Falken Ziex ZE001 A/S / Bridgestone Dueler H/P Sport',
        tekanan_ban = '33 PSI (Depan) / 32 PSI (Belakang)',
        tipe_aki = 'Q-85 (Start-Stop EFB)',
        merek_aki_oem = 'Panasonic Q-85 / GS Yuasa Q-85',
        rekomendasi_aftermarket = 'Oli: Motul 8100 Eco-lite 0W-20 / Idemitsu 0W-20 SP. Aki: GS Astra Q-85 EFB / Amaron Q-85. Busi: NGK SILZKAR7B11.',
        updated_at = NOW()
      WHERE id = 7492;

      UPDATE kendaraan SET
        tahun = '2019–sekarang (SK)',
        kode_mesin = 'Subaru FB20D (2.0L) / FB25D (2.5L) DOHC 16V Boxer Horizontally-Opposed',
        kapasitas_cc = '1995 cc / 2498 cc',
        viskositas_oli = '0W-20 API SP / ILSAC GF-6A',
        standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic (Subaru OEM)',
        kapasitas_oli = '4.8 L (Drain + Filter)',
        tipe_transmisi = 'CVT (Lineartronic)',
        detail_transmisi = 'Lineartronic CVT + Symmetrical All-Wheel Drive (X-Mode)',
        oli_transmisi = 'Subaru Lineartronic CVT Fluid II (Kapasitas: ±8.2 L)',
        tipe_aki = 'Q-85 EFB',
        merek_aki_oem = 'Panasonic Q-85',
        updated_at = NOW()
      WHERE id = 7494;

      UPDATE kendaraan SET
        tahun = '2017–2022 (GT)',
        kode_mesin = 'Subaru FB20B / FB20D 2.0L DOHC 16V Boxer Horizontally-Opposed',
        kapasitas_cc = '1995 cc',
        viskositas_oli = '0W-20 API SN / SP',
        standar_oli = 'API SN / SP — Full Synthetic',
        kapasitas_oli = '4.8 L (Drain + Filter)',
        tipe_transmisi = 'CVT (Lineartronic)',
        detail_transmisi = 'Lineartronic CVT (AWD)',
        oli_transmisi = 'Subaru Lineartronic CVT Fluid II (Kapasitas: ±8.0 L)',
        tipe_aki = 'Q-85 EFB',
        updated_at = NOW()
      WHERE id = 7496;

      UPDATE kendaraan SET
        tahun = '2009–2014 (BM/BR)',
        kode_mesin = 'Subaru EJ20 / EJ25 4-Silinder Boxer / EZ36 3.6L 6-Silinder Boxer',
        kapasitas_cc = '1994 cc - 3629 cc',
        viskositas_oli = '5W-30 / 0W-20 API SN',
        standar_oli = 'API SN / ACEA A3/B4',
        kapasitas_oli = '4.2 L (4-Silinder) / 6.5 L (3.6R Boxer 6-Silinder)',
        tipe_transmisi = 'CVT / AT 5-speed',
        detail_transmisi = 'Lineartronic CVT / 5EAT Automatic (Symmetrical AWD)',
        oli_transmisi = 'Subaru Lineartronic CVT Fluid / Subaru ATF HP',
        updated_at = NOW()
      WHERE id = 7490;

      UPDATE kendaraan SET
        tahun = '2008–2015 (YA)',
        kode_mesin = 'Subaru EJ20 2.0L 4-Silinder DOHC 16V Boxer (NA / Turbo)',
        kapasitas_cc = '1994 cc',
        viskositas_oli = '5W-30 API SN',
        standar_oli = 'API SN / CF — Synthetic',
        kapasitas_oli = '4.2 L (Drain + Filter)',
        tipe_transmisi = 'AT 5-speed / CVT',
        detail_transmisi = '5EAT Automatic / Lineartronic CVT',
        oli_transmisi = 'Subaru ATF HP / Lineartronic CVT Fluid',
        updated_at = NOW()
      WHERE id = 7498;
    `);
    console.log('   ✅ Spesifikasi Subaru Boxer berhasil diperbarui secara akurat.');

    // ─────────────────────────────────────────────────────────────────────────
    // 4. OVERHAUL SPESIFIKASI VOLKSWAGEN (TSI / DSG Asli)
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 4. Memperbarui Spesifikasi Volkswagen (TSI Engine & DSG ATPM Garuda Mataram) ---');
    // Golf (1.2 TSI, 1.4 TSI, 2.0 GTI)
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2013–2020 (Mk7 / Mk7.5)',
        kode_mesin = 'VW EA211 1.2L / 1.4L TSI Turbo (CJZA/CZDA) / EA888 2.0 TSI (GTI)',
        kapasitas_cc = '1197 cc / 1395 cc / 1984 cc',
        viskositas_oli = '5W-30 / 5W-40 (VW 502 00 / 504 00 / 508 00)',
        standar_oli = 'VW 502 00 / 504 00 / 505 00 — Full Synthetic',
        kapasitas_oli = '4.0 L (1.2/1.4 TSI) / 4.7 L (2.0 GTI)',
        tipe_transmisi = 'Dual Clutch (DSG)',
        detail_transmisi = 'VW DSG 7-Speed Dry Clutch (DQ200) / DSG 6-Speed Wet Clutch (DQ250 GTI)',
        oli_transmisi = 'VW G 052 171 A2 (Gearbox DQ200: 1.7 L) + VW G 004 000 (Mechatronic: 1.0 L) / DQ250: G 052 182 (5.2 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        tipe_sistem_rem = 'Cakram Berventilasi (Depan & Belakang) + ABS + ESP',
        minyak_rem = 'DOT 4 (VW Standard 501 14)',
        ukuran_ban = '205/55 R16 / 225/45 R17',
        merek_ban_oem = 'Pirelli Cinturato P7 / Dunlop Sport Maxx',
        tekanan_ban = '32 - 34 PSI',
        tipe_aki = 'DIN 60 / DIN 66 (56030 / 56638)',
        merek_aki_oem = 'Varta Blue Dynamic / Moll EFB',
        rekomendasi_aftermarket = 'Oli: Motul 8100 X-cess 5W-40 / Castrol EDGE 5W-40 VW 502. Aki: Varta Blue Dynamic 56030. Busi: NGK Laser Iridium PZKER7A8EGS.',
        updated_at = NOW()
      WHERE id = 7542;

      UPDATE kendaraan SET
        tahun = '2013–2020 (Typ 6R/6C)',
        kode_mesin = 'VW EA211 1.2L TSI DOHC 16V Turbocharged (CJZB/CJZA)',
        kapasitas_cc = '1197 cc',
        viskositas_oli = '5W-30 / 5W-40 (VW 502 00 / 505 00)',
        standar_oli = 'VW 502 00 / 505 00 — Full Synthetic',
        kapasitas_oli = '3.9 L (Drain + Filter) / 3.6 L (tanpa filter)',
        tipe_transmisi = 'Dual Clutch (DSG) / Manual 5-speed',
        detail_transmisi = 'DSG 7-Speed Dry Clutch (DQ200) / MT 5-Speed',
        oli_transmisi = 'VW G 052 171 A2 (DQ200: 1.7 L) / MT: VW G 052 512 A2 (2.0 L)',
        tipe_aki = 'DIN 55 / DIN 60 (55559 / 56030)',
        merek_aki_oem = 'Varta / Banner DIN',
        updated_at = NOW()
      WHERE id = 7546;

      UPDATE kendaraan SET
        tahun = '2017–sekarang (Mk2 AD1)',
        kode_mesin = 'VW EA211 1.4L TSI DOHC 16V Turbocharged (CZEA / CZDA)',
        kapasitas_cc = '1395 cc',
        viskositas_oli = '5W-30 / 5W-40 (VW 502 00 / 504 00)',
        standar_oli = 'VW 502 00 / 504 00 — Full Synthetic',
        kapasitas_oli = '4.0 L (Drain + Filter)',
        tipe_transmisi = 'Dual Clutch (DSG)',
        detail_transmisi = 'DSG 6-Speed Wet Clutch (DQ250) / 7-Speed DQ381',
        oli_transmisi = 'VW Genuine Dual Clutch Fluid G 052 182 A2 (Kapasitas drain: ±5.2 L)',
        tipe_aki = 'DIN 66 / DIN 74 EFB',
        merek_aki_oem = 'Varta EFB DIN 66',
        updated_at = NOW()
      WHERE id = 7531;

      UPDATE kendaraan SET
        tahun = '2011–2018 (A6)',
        kode_mesin = 'VW EA211 / EA111 1.4L TSI Turbo (CAXA / CZDA)',
        kapasitas_cc = '1395 cc',
        viskositas_oli = '5W-30 / 5W-40 (VW 502 00)',
        standar_oli = 'VW 502 00 — Full Synthetic',
        kapasitas_oli = '4.0 L (Drain + Filter)',
        tipe_transmisi = 'Dual Clutch (DSG)',
        detail_transmisi = 'DSG 7-Speed DQ200',
        oli_transmisi = 'VW G 052 171 A2 (1.7 L) + G 004 000 (1.0 L)',
        updated_at = NOW()
      WHERE id = 7552;

      UPDATE kendaraan SET
        tahun = '2011–2016 (1T3)',
        kode_mesin = 'VW EA111 / EA211 1.4L TSI Twincharger / Turbo (CAVD / CZDA)',
        kapasitas_cc = '1390 cc - 1395 cc',
        viskositas_oli = '5W-30 / 5W-40 (VW 502 00 / 504 00)',
        standar_oli = 'VW 502 00 — Full Synthetic',
        kapasitas_oli = '3.8 L (Drain + Filter)',
        tipe_transmisi = 'Dual Clutch (DSG)',
        detail_transmisi = 'DSG 7-Speed DQ200',
        oli_transmisi = 'VW G 052 171 A2 (1.7 L)',
        updated_at = NOW()
      WHERE id = 7539;

      UPDATE kendaraan SET
        tahun = '2000–2010 (Typ 9C/1Y)',
        kode_mesin = 'VW EA113 2.0L 4-Silinder SOHC 8V (AQY / APK / AEG)',
        kapasitas_cc = '1984 cc',
        viskositas_oli = '5W-40 / 10W-40 (VW 502 00)',
        standar_oli = 'VW 502 00 / 505 00',
        kapasitas_oli = '4.2 L (Drain + Filter)',
        tipe_transmisi = 'AT 4-speed / 6-speed Tiptronic',
        detail_transmisi = 'VW 01M 4-Speed Automatic / Aisin 09G 6-Speed',
        oli_transmisi = 'VW G 052 025 A2 / G 052 162 A2 (Kapasitas: ±5.0 L)',
        updated_at = NOW()
      WHERE id = 7554;

      UPDATE kendaraan SET
        tahun = '2011–2018 (7P)',
        kode_mesin = 'VW 3.0L V6 TSI Supercharged (CJTA) / 3.6L VR6 FSI (BHK)',
        kapasitas_cc = '2995 cc / 3597 cc',
        viskositas_oli = '5W-30 / 5W-40 (VW 502 00 / 504 00)',
        standar_oli = 'VW 502 00 / 504 00 — Full Synthetic',
        kapasitas_oli = '6.8 L (3.0 TSI) / 6.7 L (3.6 VR6)',
        tipe_transmisi = 'AT 8-speed',
        detail_transmisi = 'Aisin AL1000 (0C8) 8-Speed Automatic Tiptronic (4Motion)',
        oli_transmisi = 'VW G 055 540 A2 (Kapasitas: ±9.0 L)',
        updated_at = NOW()
      WHERE id = 7534;
    `);
    console.log('   ✅ Spesifikasi Volkswagen TSI/DSG berhasil diperbarui secara akurat.');

    // ─────────────────────────────────────────────────────────────────────────
    // 5. OVERHAUL SPESIFIKASI MERCEDES-BENZ (OM-Series Diesel & 7G/9G-Tronic)
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 5. Memperbarui Spesifikasi Mercedes-Benz (OM-Series Diesel ATPM DCVI / MBDI) ---');
    // Sprinter 315 & 415 CDI
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2018–sekarang (VS30 / W907)',
        kode_mesin = 'Mercedes-Benz OM651 DE 22 LA 2.1L 4-Silinder CDI Twin-Turbocharged / OM654 2.0L',
        kapasitas_cc = '2143 cc',
        viskositas_oli = '5W-30 / 5W-40 (MB-Approval 229.51 / 229.52)',
        standar_oli = 'MB-Approval 229.51 / 229.52 — Low SPAsh Diesel Synthetic',
        kapasitas_oli = '11.5 L (OM651 dengan filter)',
        tipe_transmisi = 'Manual 6-speed / AT 7G-Tronic',
        detail_transmisi = 'Mercedes-Benz ECO Gear 360 6-Speed MT / 7G-Tronic Plus AT',
        oli_transmisi = 'MT: MB 235.10 (SAE 75W-80, 2.0 L) / AT: MB 236.15 ATF (7.0 L)',
        tipe_sistem_rem = 'Cakram Berventilasi (Depan & Belakang) + Adaptive ESP',
        minyak_rem = 'DOT 4 Plus (MB 331.0)',
        ukuran_ban = '235/65 R16C',
        merek_ban_oem = 'Continental VanContact / Michelin Agilis 3',
        tekanan_ban = '45 PSI (Depan) / 55 - 65 PSI (Belakang)',
        tipe_aki = 'DIN 100 AGM (LN5 95Ah - 100Ah)',
        merek_aki_oem = 'Mercedes-Benz Genuine AGM / Varta Silver Dynamic AGM',
        rekomendasi_aftermarket = 'Oli: Mobil 1 ESP 5W-30 / Shell Helix Ultra ECT C2/C3 0W-30 / Motul 8100 X-clean EFE. Aki: Varta AGM LN5. Filter: Mann Filter HU 7010 z.',
        updated_at = NOW()
      WHERE id IN (7328, 7329);

      UPDATE kendaraan SET
        tahun = '2019–sekarang (W447)',
        kode_mesin = 'Mercedes-Benz OM654 2.0L 4-Silinder Turbo Diesel (V 220d) / M274 2.0L Turbo Bensin (V 250)',
        kapasitas_cc = '1950 cc (Diesel) / 1991 cc (Bensin)',
        viskositas_oli = '5W-30 (MB-Approval 229.52 / 229.5)',
        standar_oli = 'MB-Approval 229.52 (Diesel) / MB 229.5 (Bensin) — Full Synthetic',
        kapasitas_oli = '8.5 L (OM654) / 7.0 L (M274)',
        tipe_transmisi = 'AT 9G-Tronic / 7G-Tronic',
        detail_transmisi = 'Mercedes-Benz 9G-Tronic 9-Speed Automatic / 7G-Tronic Plus',
        oli_transmisi = 'MB 236.17 ATF (9G-Tronic: ±9.0 L) / MB 236.15 (7G-Tronic: ±7.5 L)',
        updated_at = NOW()
      WHERE id IN (7323, 7324, 7325);

      UPDATE kendaraan SET
        tahun = '2018–sekarang (W447)',
        kode_mesin = 'Mercedes-Benz OM654 2.0L 4-Silinder CDI Turbo Diesel',
        kapasitas_cc = '1950 cc',
        viskositas_oli = '5W-30 (MB-Approval 229.52)',
        standar_oli = 'MB-Approval 229.52 — Full Synthetic',
        kapasitas_oli = '8.5 L (Drain + Filter)',
        tipe_transmisi = 'AT 9G-Tronic',
        detail_transmisi = 'Mercedes-Benz 9G-Tronic 9-Speed Automatic',
        oli_transmisi = 'MB 236.17 ATF (Kapasitas: ±9.0 L)',
        updated_at = NOW()
      WHERE id IN (7326, 7327);

      UPDATE kendaraan SET
        tahun = '2010–2018 (W461)',
        kode_mesin = 'Mercedes-Benz OM642 DE 30 LA 3.0L V6 CDI Turbo Diesel',
        kapasitas_cc = '2987 cc',
        viskositas_oli = '5W-30 / 5W-40 (MB-Approval 229.51 / 229.52)',
        standar_oli = 'MB-Approval 229.51 / 229.52 — Full Synthetic',
        kapasitas_oli = '9.5 L (Drain + Filter)',
        tipe_transmisi = 'AT 5-speed / 7-speed',
        detail_transmisi = 'Mercedes-Benz 5G-Tronic (722.6) / 7G-Tronic (4WD)',
        oli_transmisi = 'MB 236.14 ATF (5G) / MB 236.15 (7G) (Kapasitas: ±8.5 L)',
        updated_at = NOW()
      WHERE id = 7285;

      UPDATE kendaraan SET
        tahun = '2017–sekarang (Truk Axor Euro 4)',
        kode_mesin = 'Mercedes-Benz OM906 LA 6.4L 6-Silinder Turbocharged Intercooler Euro 4',
        kapasitas_cc = '6374 cc',
        viskositas_oli = '15W-40 / 10W-40 (MB-Approval 228.3 / 228.5)',
        standar_oli = 'MB-Approval 228.3 / 228.5 / API CI-4 / CK-4 (Heavy Duty Commercial Engine Oil)',
        kapasitas_oli = '28.0 L (Drain + Filter)',
        tipe_transmisi = 'Manual 9-speed',
        detail_transmisi = 'Mercedes-Benz G 131 9-Speed Manual Synchromesh dengan Crawler',
        oli_transmisi = 'MB 235.1 / SAE 80W-90 GL-4 (Kapasitas: ±9.5 L)',
        tipe_aki = 'N150 / N200 (150Ah - 200Ah 24V Sistem)',
        merek_aki_oem = 'GS Astra Commercial N150 / Yuasa 24V',
        updated_at = NOW()
      WHERE id IN (7349, 7350, 7351);

      UPDATE kendaraan SET
        tahun = '2016–sekarang (Truk Tambang Heavy Duty)',
        kode_mesin = 'Mercedes-Benz OM501 LA 11.9L V6 Turbocharged Intercooler / OM471 12.8L',
        kapasitas_cc = '11946 cc',
        viskositas_oli = '15W-40 / 10W-40 (MB-Approval 228.3 / 228.5)',
        standar_oli = 'MB-Approval 228.3 / 228.5 / API CI-4 Plus (Heavy Duty Commercial)',
        kapasitas_oli = '34.0 L (Drain + Filter)',
        tipe_transmisi = 'Manual / AMT (Mercedes PowerShift 3)',
        detail_transmisi = 'Mercedes-Benz G 240 / G 330 16-Speed AMT PowerShift 3',
        oli_transmisi = 'MB 235.11 (SAE 75W-90 Synthetic, Kapasitas: ±13.0 L)',
        updated_at = NOW()
      WHERE id = 7353;

      UPDATE kendaraan SET
        tahun = '2015–sekarang (Sasis Bus Antarkota & Pariwisata)',
        kode_mesin = 'Mercedes-Benz OM906 LA (OH 1526/1626) / OM457 LA (O 500 RS 1836 - 12.0L)',
        kapasitas_cc = '6374 cc (OM906) / 11967 cc (OM457)',
        viskositas_oli = '15W-40 / 10W-40 (MB-Approval 228.3 / 228.5)',
        standar_oli = 'MB-Approval 228.3 / 228.5 — Heavy Duty Diesel Engine Oil',
        kapasitas_oli = '28.0 L (OM906) / 33.0 L (OM457)',
        tipe_transmisi = 'Manual 6-speed / ZF Ecolife AT',
        detail_transmisi = 'Mercedes-Benz G 85-6 MT / ZF 6S-1000 MT / ZF Ecolife 6-Speed AT',
        oli_transmisi = 'MB 235.1 (SAE 80W-90, Kapasitas: ±9.0 L)',
        updated_at = NOW()
      WHERE id IN (7345, 7346, 7347, 7348, 7355);
    `);
    console.log('   ✅ Spesifikasi Mercedes-Benz Komersial & Van berhasil diperbarui secara akurat.');

    // ─────────────────────────────────────────────────────────────────────────
    // 6. OVERHAUL SPESIFIKASI TOYOTA (Land Cruiser, Kijang, Soluna, dll.)
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 6. Memperbarui Spesifikasi Toyota (ATPM Toyota Astra Motor) ---');
    // Land Cruiser (200, 300, Prado, FJ)
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2008–sekarang (LC200 / LC300)',
        bahan_bakar = 'Diesel',
        kode_mesin = 'Toyota 1VD-FTV 4.5L V8 Twin-Turbo Diesel (LC200) / F33A-FTV 3.3L V6 Twin-Turbo Diesel (LC300)',
        kapasitas_cc = '4461 cc (LC200) / 3346 cc (LC300)',
        viskositas_oli = '5W-30 / 0W-30 (Toyota Genuine Diesel Oil DL-1 / ACEA C2)',
        standar_oli = 'JASO DL-1 / ACEA C2 — Low Ash Synthetic (Toyota OEM Diesel)',
        kapasitas_oli = '9.2 L (1VD-FTV LC200) / 7.5 L (F33A-FTV LC300)',
        tipe_transmisi = 'AT 6-speed / 10-speed',
        detail_transmisi = 'Aisin AB60F 6-Speed AT (LC200) / AWR10L65 10-Speed AT (LC300) Full-Time 4WD',
        oli_transmisi = 'Toyota Genuine ATF WS (Kapasitas drain: ±5.5 L, Total: ±11.0 L)',
        tipe_power_steering = 'Hidrolik',
        fluida_power_steering = 'Toyota Genuine Power Steering Fluid / ATF Dexron III (1.2 L)',
        tipe_sistem_rem = 'Cakram Berventilasi 4-Piston Depan + Cakram Belakang + Multi-Terrain ABS',
        minyak_rem = 'DOT 4 / DOT 5.1 (Toyota Genuine Brake Fluid)',
        ukuran_ban = '285/60 R18 (LC200) / 265/65 R18 (LC300 GR Sport) / 265/55 R20',
        merek_ban_oem = 'Dunlop Grandtrek AT23 / Bridgestone Dueler A/T 693',
        tekanan_ban = '32 - 34 PSI',
        tipe_aki = '105D31L / 115D31L (Dual Battery 90Ah - 105Ah)',
        merek_aki_oem = 'GS Yuasa 105D31L / Panasonic D31L',
        rekomendasi_aftermarket = 'Oli: Toyota Motor Oil (TMO) Diesel 5W-30 DL-1 / Mobil 1 ESP 5W-30 / Motul 8100 Eco-clean 5W-30. Aki: GS Astra MF 105D31L. Busi/Glow: Denso OEM.',
        updated_at = NOW()
      WHERE id = 6721;

      UPDATE kendaraan SET
        tahun = '2009–sekarang (J150 / J250)',
        kode_mesin = 'Toyota 2TR-FE 2.7L Dual VVT-i (Bensin) / 1GD-FTV 2.8L VN Turbo Diesel',
        kapasitas_cc = '2693 cc (Bensin) / 2755 cc (Diesel)',
        viskositas_oli = '0W-20 / 5W-30 API SP (Bensin) / 5W-30 DL-1 / ACEA C2 (Diesel)',
        standar_oli = 'API SP (Bensin) / JASO DL-1 (Diesel)',
        kapasitas_oli = '5.6 L (2TR-FE) / 7.5 L (1GD-FTV)',
        tipe_transmisi = 'AT 6-speed',
        detail_transmisi = 'Aisin AC60F 6-Speed Automatic (Full-Time 4WD Torsen LSD)',
        oli_transmisi = 'Toyota Genuine ATF WS (Kapasitas: ±7.5 L)',
        tipe_power_steering = 'Hidrolik',
        fluida_power_steering = 'Toyota Power Steering Fluid / ATF Dexron III',
        ukuran_ban = '265/65 R17 / 265/60 R18',
        merek_ban_oem = 'Dunlop Grandtrek AT20 / Michelin LTX',
        tipe_aki = '80D26L (Bensin) / 105D31L (Diesel)',
        updated_at = NOW()
      WHERE id = 6727;

      UPDATE kendaraan SET
        tahun = '2006–2014 (GSJ15W)',
        kode_mesin = 'Toyota 1GR-FE 4.0L V6 DOHC 24V Dual VVT-i',
        kapasitas_cc = '3956 cc',
        viskositas_oli = '0W-20 / 5W-30 API SN / SP',
        standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '6.1 L (dengan filter) / 5.7 L (tanpa filter)',
        tipe_transmisi = 'AT 5-speed',
        detail_transmisi = 'Aisin A750F 5-Speed Automatic (Part-Time / Full-Time 4WD)',
        oli_transmisi = 'Toyota Genuine ATF WS (Kapasitas: ±7.2 L)',
        tipe_aki = '80D26R',
        ukuran_ban = '265/70 R17',
        updated_at = NOW()
      WHERE id = 6718;

      UPDATE kendaraan SET
        tahun = '1998–2007 (J100)',
        kode_mesin = 'Toyota 2UZ-FE 4.7L V8 DOHC 32V (VVT-i)',
        kapasitas_cc = '4664 cc',
        viskositas_oli = '5W-30 / 10W-40 API SN',
        standar_oli = 'API SN / CF',
        kapasitas_oli = '6.8 L (Drain + Filter)',
        tipe_transmisi = 'AT 4-speed / 5-speed',
        detail_transmisi = 'Aisin A343F 4AT / A750F 5AT (Full-Time 4WD)',
        oli_transmisi = 'Toyota ATF Type T-IV (4AT) / Toyota ATF WS (5AT)',
        tipe_aki = '105D31L',
        updated_at = NOW()
      WHERE id = 6725;
    `);

    // Kijang Generasi Kapsul & Super (Rover, SSX, SX, Krista, dll.)
    await client.query(`
      UPDATE kendaraan SET
        tahun = '1997–2004 (Kijang Kapsul KF70/KF80)',
        kode_mesin = 'Toyota 7K-E 1.8L (1781 cc) EFI / 1RZ-E 2.0L (1998 cc) EFI / 2L 2.4L Diesel (2446 cc)',
        kapasitas_cc = '1781 cc (1.8 Bensin) / 1998 cc (2.0 Bensin) / 2446 cc (Diesel)',
        viskositas_oli = '10W-40 / 15W-40 API SL/SM (Bensin) / 15W-40 API CF-4/CH-4 (Diesel)',
        standar_oli = 'API SL/SM (Bensin) / API CF/CH-4 (Diesel)',
        kapasitas_oli = '3.7 L (7K-E dengan filter) / 4.0 L (1RZ-E) / 5.5 L (2L Diesel)',
        tipe_transmisi = 'Manual 5-speed / AT 4-speed',
        detail_transmisi = 'Toyota G52 5-Speed Manual / A43DL 4-Speed Automatic',
        oli_transmisi = 'MT: SAE 75W-90 GL-4 (2.1 L) / AT: Toyota ATF D-II / Dexron III (3.5 L drain)',
        tipe_power_steering = 'Hidrolik',
        fluida_power_steering = 'Toyota Power Steering Fluid / ATF Dexron III (0.8 L)',
        tipe_sistem_rem = 'Cakram Depan, Teromol Belakang + Booster',
        minyak_rem = 'DOT 3 / DOT 4',
        ukuran_ban = '185/80 R14 (Standar) / 195/70 R14 (LGX/Krista) / 195/65 R15',
        merek_ban_oem = 'Bridgestone Dueler 684 / Dunlop SP Touring',
        tekanan_ban = '30 - 32 PSI (Depan) / 34 - 38 PSI (Belakang saat muatan)',
        tipe_aki = 'NS50Z / 55D23R (Bensin) / N50Z / N70 (Diesel)',
        merek_aki_oem = 'GS Astra NS50Z / Yuasa Pafecta',
        rekomendasi_aftermarket = 'Oli: Shell Helix HX6 10W-40 / Pertamina Fastron Techno 10W-40 / Meditran SX 15W-40 (Diesel). Busi: Denso W16EX-U / NGK BPR5EY.',
        updated_at = NOW()
      WHERE id IN (6746, 6747, 6749, 6736);

      UPDATE kendaraan SET
        tahun = '1997–2003 (AL50)',
        kode_mesin = 'Toyota 5A-FE 1.5L 4-Silinder DOHC 16-Valve Twin Cam EFI',
        kapasitas_cc = '1498 cc',
        viskositas_oli = '10W-40 / 5W-30 API SL / SM',
        standar_oli = 'API SL / SM / SN',
        kapasitas_oli = '3.3 L (dengan filter) / 3.0 L (tanpa filter)',
        tipe_transmisi = 'Manual 5-speed / AT 4-speed',
        detail_transmisi = 'Toyota C150 5-Speed Manual / A132L 3AT / A240L 4AT',
        oli_transmisi = 'MT: SAE 75W-90 GL-4 (2.0 L) / AT: ATF Dexron III (3.0 L drain)',
        tipe_power_steering = 'Hidrolik',
        fluida_power_steering = 'Toyota Power Steering Fluid / ATF Dexron III',
        ukuran_ban = '175/65 R14 / 185/60 R14',
        tipe_aki = 'NS40ZL (35Ah)',
        updated_at = NOW()
      WHERE id = 6708;

      UPDATE kendaraan SET
        tahun = '2015–sekarang (AH30 / AH40)',
        kode_mesin = 'Toyota 2AR-FE 2.5L 4-Silinder Dual VVT-i (2493 cc) / T24A-FTS 2.4L Turbo',
        kapasitas_cc = '2493 cc',
        viskositas_oli = '0W-20 / 5W-30 API SP',
        standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '4.4 L (dengan filter) / 4.1 L (tanpa filter)',
        tipe_transmisi = 'CVT (Super CVT-i)',
        detail_transmisi = 'Super CVT-i 7-Speed Sequential Mode',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±7.5 L)',
        tipe_aki = '55D23L / Q-85',
        updated_at = NOW()
      WHERE id = 6768;

      UPDATE kendaraan SET
        tahun = '2014–sekarang (R80 / R90)',
        kode_mesin = 'Toyota 3ZR-FAE 2.0L Valvematic (1987 cc) / M20A-FKS 2.0L Dynamic Force',
        kapasitas_cc = '1987 cc',
        viskositas_oli = '0W-20 / 5W-30 API SP',
        standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '4.2 L (dengan filter)',
        tipe_transmisi = 'CVT (Super CVT-i)',
        detail_transmisi = 'Super CVT-i dengan 7-Speed Sport Sequential Shiftmatic',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±7.0 L)',
        tipe_aki = '55D23L / Q-85',
        updated_at = NOW()
      WHERE id = 6751;

      UPDATE kendaraan SET
        tahun = '2023–sekarang (XA50 PHEV / Hybrid)',
        bahan_bakar = 'Bensin + Listrik (Hybrid HEV / PHEV)',
        kode_mesin = 'Toyota A25A-FXS 2.5L 4-Silinder Dynamic Force + Motor Listrik (E-Four)',
        kapasitas_cc = '2487 cc',
        viskositas_oli = '0W-16 / 0W-20 API SP / ILSAC GF-6B',
        standar_oli = 'API SP / ILSAC GF-6B — Ultra Low Viscosity Synthetic',
        kapasitas_oli = '4.5 L (Drain + Filter)',
        tipe_transmisi = 'E-CVT',
        detail_transmisi = 'Electronically Controlled Continuously Variable Transmission (E-CVT)',
        oli_transmisi = 'Toyota Genuine e-Transaxle Fluid TE / ATF WS (Kapasitas: ±4.0 L)',
        tipe_aki = 'DIN 45 / LN1 AGM (Baterai Asesori 12V)',
        updated_at = NOW()
      WHERE id = 6713;
    `);
    console.log('   ✅ Spesifikasi Toyota Land Cruiser, Kijang, Soluna, dll. berhasil diperbarui secara akurat.');

    // ─────────────────────────────────────────────────────────────────────────
    // 7. OVERHAUL SPESIFIKASI DAIHATSU (Taft Diesel, Terios, Xenia, Ceria, dll.)
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 7. Memperbarui Spesifikasi Daihatsu (ATPM Astra Daihatsu Motor) ---');
    // Taft Diesel
    await client.query(`
      UPDATE kendaraan SET
        tahun = '1984–2007 (F70 / F73 / F75 / F78 Hiline)',
        bahan_bakar = 'Diesel',
        kode_mesin = 'Daihatsu DL41 (2.5L) / DL42 (2.8L) 4-Silinder Diesel Direct Injection Heavy Duty',
        kapasitas_cc = '2765 cc (DL42) / 2530 cc (DL41)',
        viskositas_oli = '15W-40 / 10W-40 API CF-4 / CH-4 / CI-4',
        standar_oli = 'API CH-4 / CI-4 (Diesel Engine Oil)',
        kapasitas_oli = '6.0 L (dengan filter) / 5.5 L (tanpa filter)',
        tipe_transmisi = 'Manual 5-speed (4x4)',
        detail_transmisi = 'Manual 5-Speed + Transfer Case 2-Speed 4WD Part-Time',
        oli_transmisi = 'SAE 80W-90 GL-4 (Transmisi: 2.5 L) / Transfer Case: SAE 80W-90 GL-4 (1.5 L)',
        tipe_power_steering = 'Hidrolik',
        fluida_power_steering = 'Daihatsu Power Steering Fluid / ATF Dexron III (1.0 L)',
        tipe_sistem_rem = 'Cakram Depan, Teromol Belakang + Booster',
        minyak_rem = 'DOT 3 / DOT 4',
        ukuran_ban = 'F70: 205/80 R16 / 235/75 R15 (Rocky/Hiline)',
        merek_ban_oem = 'Bridgestone Dueler M/T 674 / GT Radial Savero',
        tekanan_ban = '30 PSI (Depan) / 35 PSI (Belakang)',
        tipe_aki = 'N70 / N70Z / 95D31R (75Ah - 80Ah Heavy Duty)',
        merek_aki_oem = 'GS Astra N70Z / Yuasa Pafecta N70',
        rekomendasi_aftermarket = 'Oli: Pertamina Meditran SX 15W-40 / Shell Rimula R4 X 15W-40. Aki: GS Astra Premium N70Z. Filter Oli: Denso / Sakura C-1109.',
        updated_at = NOW()
      WHERE id = 6782;

      UPDATE kendaraan SET
        tahun = '2018–sekarang (F800)',
        kode_mesin = 'Daihatsu/Toyota 2NR-VE 1.5L 4-Silinder DOHC 16V Dual VVT-i',
        kapasitas_cc = '1496 cc',
        viskositas_oli = '0W-20 / 5W-30 API SN / SP',
        standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic (Daihatsu Genuine Oil)',
        kapasitas_oli = '3.3 L (dengan filter) / 3.1 L (tanpa filter)',
        tipe_transmisi = 'Manual 5-speed / AT 4-speed',
        detail_transmisi = 'Manual 5-Speed (RWD) / Aisin 4-Speed Automatic (RWD)',
        oli_transmisi = 'MT: SAE 75W-90 GL-4 (2.2 L) / AT: Daihatsu ATF D-III / Toyota ATF WS (2.5 L drain)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        ukuran_ban = '215/65 R16 (X) / 215/60 R17 (R)',
        tipe_aki = '34B19R / 40B19R (NS40)',
        updated_at = NOW()
      WHERE id = 6776;

      UPDATE kendaraan SET
        tahun = '2021–sekarang (W100/W101)',
        kode_mesin = 'Daihatsu 1NR-VE 1.3L / 2NR-VE 1.5L 4-Silinder DOHC 16V Dual VVT-i',
        kapasitas_cc = '1329 cc / 1496 cc',
        viskositas_oli = '0W-20 / 5W-30 API SP',
        standar_oli = 'API SP / ILSAC GF-6A — Daihatsu Genuine Oil (DGO)',
        kapasitas_oli = '3.3 L (dengan filter) / 3.1 L (tanpa filter)',
        tipe_transmisi = 'CVT (D-CVT) / Manual 5-speed',
        detail_transmisi = 'Dual Mode CVT (D-CVT) / Manual 5-Speed (FWD DNGA)',
        oli_transmisi = 'Daihatsu D-CVT Fluid (Kapasitas: ±5.8 L) / MT: SAE 75W-90 GL-4 (2.1 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        ukuran_ban = '185/65 R15 (1.3) / 195/60 R16 (1.5)',
        tipe_aki = 'M-42 (D-CVT dengan Eco Idle) / 34B19L',
        updated_at = NOW()
      WHERE id IN (6777, 6778, 6779);

      UPDATE kendaraan SET
        tahun = '2001–2006 (L880)',
        kode_mesin = 'Daihatsu ED-10 847 cc 3-Silinder SOHC 6-Valve Carburetor',
        kapasitas_cc = '847 cc',
        viskositas_oli = '10W-30 / 10W-40 API SG / SJ / SL',
        standar_oli = 'API SL / SJ',
        kapasitas_oli = '2.7 L (dengan filter) / 2.4 L (tanpa filter)',
        tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed Transaxle (FWD)',
        oli_transmisi = 'SAE 75W-90 / 80W-90 GL-4 (2.1 L)',
        tipe_power_steering = 'Manual (Tanpa Power Steering) / Hidrolik',
        fluida_power_steering = 'ATF Dexron III (0.8 L)',
        ukuran_ban = '155/70 R12',
        tipe_aki = 'NS40ZL (35Ah)',
        updated_at = NOW()
      WHERE id = 6772;

      UPDATE kendaraan SET
        tahun = '1987–1998 (G100/G102 Classy/Winner)',
        kode_mesin = 'Daihatsu CB-23 (1.0L 3-Silinder) / HC-C (1.3L 4-Silinder SOHC 16V)',
        kapasitas_cc = '993 cc / 1295 cc',
        viskositas_oli = '10W-40 / 15W-40 API SF / SG / SL',
        standar_oli = 'API SL / SJ',
        kapasitas_oli = '3.2 L (dengan filter) / 2.9 L (tanpa filter)',
        tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed Transaxle',
        oli_transmisi = 'SAE 80W-90 GL-4 (2.2 L)',
        ukuran_ban = '165/70 R13 / 175/70 R13',
        tipe_aki = 'NS40ZL',
        updated_at = NOW()
      WHERE id = 6773;

      UPDATE kendaraan SET
        tahun = '2014–sekarang (LA400K)',
        kode_mesin = 'Daihatsu KF-VET 658 cc 3-Silinder DOHC 12V Turbocharged DVVT',
        kapasitas_cc = '658 cc',
        viskositas_oli = '0W-20 / 5W-30 API SN / SP',
        standar_oli = 'API SP / ILSAC GF-6 — Full Synthetic',
        kapasitas_oli = '2.9 L (dengan filter) / 2.7 L (tanpa filter)',
        tipe_transmisi = 'CVT (7-speed Manual Mode) / Manual 5-speed',
        detail_transmisi = 'Super CVT-i 7-Speed / MT 5-Speed dengan LSD',
        oli_transmisi = 'Daihatsu Genuine CVT Fluid Amix (5.7 L) / MT: 75W-85 GL-4 (2.2 L)',
        tipe_aki = 'M-42 (Idling Stop EFB)',
        updated_at = NOW()
      WHERE id = 6774;
    `);
    console.log('   ✅ Spesifikasi Daihatsu Taft Diesel, Terios, Xenia, Ceria berhasil diperbarui.');

    // ─────────────────────────────────────────────────────────────────────────
    // 8. OVERHAUL SPESIFIKASI HONDA (Stepwgn - Bensin VTEC)
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 8. Memperbarui Spesifikasi Honda Stepwgn (ATPM HPM) ---');
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2015–2022 (RP1/RP2/RP3)',
        bahan_bakar = 'Bensin',
        kode_mesin = 'Honda L15B 1.5L DOHC 16V VTEC Turbo Direct Injection (Earth Dreams Technology)',
        kapasitas_cc = '1496 cc',
        viskositas_oli = '0W-20 / 5W-30 API SP / ILSAC GF-6A',
        standar_oli = 'API SP / ILSAC GF-6A — Honda Automobile Oil E-Pro Gold / Green Full Synthetic',
        kapasitas_oli = '3.7 L (dengan filter) / 3.4 L (tanpa filter)',
        tipe_transmisi = 'CVT',
        detail_transmisi = 'Continuously Variable Transmission (CVT) dengan Paddle Shift',
        oli_transmisi = 'Honda Genuine HCF-2 CVT Fluid (Kapasitas drain: ±3.5 L, Total: ±6.8 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        tipe_sistem_rem = 'Cakram Berventilasi (Depan & Belakang) + ABS + EBD + VSA',
        minyak_rem = 'DOT 3 / DOT 4 (Honda Genuine Brake Fluid)',
        ukuran_ban = '205/60 R16 (Spada) / 205/55 R17',
        merek_ban_oem = 'Bridgestone Turanza ER33 / Yokohama BluEarth',
        tekanan_ban = '34 PSI (Depan) / 36 PSI (Belakang)',
        tipe_aki = 'N-55 / Q-85 (EFB Idling Stop)',
        merek_aki_oem = 'Panasonic N-55 / GS Yuasa N-55',
        rekomendasi_aftermarket = 'Oli: Honda E-Pro Gold 0W-20 / Motul H-Tech 100 Plus 0W-20 / Shell Helix Ultra 0W-20. Aki: GS Astra N-55 EFB. Busi: NGK Laser Iridium DILZKAR7C11S.',
        updated_at = NOW()
      WHERE id = 6801;
    `);
    console.log('   ✅ Spesifikasi Honda Stepwgn berhasil diperbaiki.');

    // ─────────────────────────────────────────────────────────────────────────
    // 9. OVERHAUL SPESIFIKASI MG (Morris Garages SAIC ATPM MG Motor Indonesia)
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 9. Memperbarui Spesifikasi MG (ATPM MG Motor Indonesia) ---');
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2020–sekarang',
        kode_mesin = 'SAIC 15S4C 1.5L 4-Silinder DOHC 16V VTi-TECH',
        kapasitas_cc = '1498 cc',
        viskositas_oli = '0W-20 / 5W-30 API SN / SP',
        standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic (MG Genuine Oil)',
        kapasitas_oli = '4.0 L (Drain + Filter) / 3.7 L (tanpa filter)',
        tipe_transmisi = 'CVT (8-speed simulation) / AT 4-speed',
        detail_transmisi = 'CVT 8-Speed Simulation / Aisin 4-Speed Automatic',
        oli_transmisi = 'MG Genuine CVT Fluid (NS-3 spec, Kapasitas drain: ±3.8 L) / ATF Dexron VI',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        ukuran_ban = '215/60 R16 (Activate) / 215/50 R17 (Ignite/Magnify)',
        tipe_aki = 'DIN 55 (55559 / LN2 60Ah)',
        merek_aki_oem = 'Camel DIN 55 / GS Astra DIN 55',
        updated_at = NOW()
      WHERE id IN (7403, 7404);

      UPDATE kendaraan SET
        tahun = '2020–sekarang',
        kode_mesin = 'SAIC Mega Tech 15E4E 1.5L 4-Silinder DOHC 16V Turbo TGI Direct Injection',
        kapasitas_cc = '1490 cc',
        viskositas_oli = '5W-30 API SP / ACEA C3',
        standar_oli = 'API SP / ACEA C3 — Full Synthetic',
        kapasitas_oli = '4.5 L (Drain + Filter)',
        tipe_transmisi = 'Dual Clutch (DCT)',
        detail_transmisi = '7-Speed Twin Clutch Sportronic Transmission (TST Wet Dual Clutch)',
        oli_transmisi = 'MG Dual Clutch Transmission Fluid (Kapasitas: ±5.5 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        ukuran_ban = '215/60 R17 (Activate) / 235/50 R18 (Ignite/Magnify i-Smart)',
        tipe_aki = 'DIN 66 / DIN 74 (LN3 70Ah)',
        updated_at = NOW()
      WHERE id IN (7405, 7406);

      UPDATE kendaraan SET
        tahun = '2022–sekarang',
        kode_mesin = 'SAIC 15S4C 1.5L 4-Silinder DOHC 16V VTi-TECH (114 HP)',
        kapasitas_cc = '1498 cc',
        viskositas_oli = '0W-20 / 5W-30 API SP',
        standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '4.0 L (Drain + Filter)',
        tipe_transmisi = 'CVT (8-speed simulation)',
        detail_transmisi = 'CVT dengan 8-Speed Virtual Gear Shift Mode',
        oli_transmisi = 'MG CVT Fluid NS-3 (Kapasitas: ±3.8 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        ukuran_ban = '205/55 R16 / 215/50 R17 (Magnify)',
        tipe_aki = 'DIN 55 (LN2 60Ah)',
        updated_at = NOW()
      WHERE id IN (7407, 7408);

      UPDATE kendaraan SET
        tahun = '2021–sekarang',
        kode_mesin = 'SAIC SC20M 2.0L 4-Silinder DOHC 16V Turbo Diesel Direct Injection',
        kapasitas_cc = '1996 cc',
        viskositas_oli = '5W-30 API CK-4 / ACEA C3',
        standar_oli = 'ACEA C3 / API CK-4 — Low SAPS Synthetic',
        kapasitas_oli = '6.5 L (Drain + Filter)',
        tipe_transmisi = 'AT 6-speed / Manual 6-speed',
        detail_transmisi = '6-Speed Automatic / 6-Speed Manual (4x4 Part-Time)',
        oli_transmisi = 'AT: Dexron VI (Kapasitas: ±8.0 L) / MT: 75W-90 GL-4 (2.5 L)',
        updated_at = NOW()
      WHERE id IN (7409, 7410);
    `);
    console.log('   ✅ Spesifikasi MG (ZS, HS, 5 GT, Extender) berhasil diperbarui.');

    // ─────────────────────────────────────────────────────────────────────────
    // 10. OVERHAUL SPESIFIKASI PROTON & DFSK & VOLVO & BAIC
    // ─────────────────────────────────────────────────────────────────────────
    console.log('\n--- 10. Memperbarui Spesifikasi Proton, DFSK, Volvo, BAIC, Geely, GWM ---');
    // Proton Savvy, Exora, Arena, Saga, dll.
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2005–2013',
        kode_mesin = 'Renault D4F 1.2L 4-Silinder 16-Valve SOHC Multipoint EFI (Renault Engine)',
        kapasitas_cc = '1149 cc',
        viskositas_oli = '10W-40 / 5W-40 API SN / ACEA A3/B4',
        standar_oli = 'Renault RN0700 / ACEA A3/B4 / API SN',
        kapasitas_oli = '3.8 L (dengan filter) / 3.5 L (tanpa filter)',
        tipe_transmisi = 'AMT 5-speed / Manual 5-speed',
        detail_transmisi = 'Magneti Marelli Quickshift 5-Speed AMT / Renault JB1 5-Speed Manual',
        oli_transmisi = 'Elf Tranself NFJ 75W-80 (2.0 L) / Robot: Tutela CS Speed (0.8 L)',
        tipe_aki = 'DIN 55 (55559)',
        ukuran_ban = '175/60 R15 / 165/65 R14',
        updated_at = NOW()
      WHERE id = 7452;

      UPDATE kendaraan SET
        tahun = '2009–sekarang',
        kode_mesin = 'Proton CamPro CFE 1.6L DOHC 16V Turbocharged Intercooler (Charge Fuel Efficiency)',
        kapasitas_cc = '1561 cc',
        viskositas_oli = '5W-30 / 10W-40 API SN Fully Synthetic',
        standar_oli = 'API SN / CF — Fully Synthetic',
        kapasitas_oli = '4.2 L (dengan filter) / 3.9 L (tanpa filter)',
        tipe_transmisi = 'CVT',
        detail_transmisi = 'Punch Powertrain VT3 CVT (Continuously Variable Transmission)',
        oli_transmisi = 'Proton Genuine CVT Fluid / Esso EZL 799A (Kapasitas: ±4.5 L)',
        tipe_aki = '55D23L (60Ah)',
        ukuran_ban = '195/65 R15 (Standard) / 205/55 R16 (Bold/Prime)',
        updated_at = NOW()
      WHERE id = 7456;

      UPDATE kendaraan SET
        tahun = '2002–2010',
        bahan_bakar = 'Bensin',
        kode_mesin = 'Mitsubishi 4G15 1.5L 4-Silinder 12-Valve SOHC Multipoint EFI',
        kapasitas_cc = '1468 cc',
        viskositas_oli = '10W-40 / 15W-40 API SL / SM',
        standar_oli = 'API SL / SM',
        kapasitas_oli = '3.5 L (dengan filter)',
        tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed FWD',
        oli_transmisi = 'SAE 75W-85 / 75W-90 GL-4 (Kapasitas: ±2.1 L)',
        tipe_aki = 'NS40ZL',
        ukuran_ban = '175/70 R14',
        updated_at = NOW()
      WHERE id = 7457;

      UPDATE kendaraan SET
        tahun = '2014–sekarang',
        kode_mesin = 'Proton CamPro VVT 1.3L / 1.6L 4-Silinder DOHC 16V VVT',
        kapasitas_cc = '1332 cc / 1597 cc',
        viskositas_oli = '5W-30 / 10W-40 API SN',
        standar_oli = 'API SN — Synthetic',
        kapasitas_oli = '3.8 L (dengan filter)',
        tipe_transmisi = 'CVT / AT 4-speed',
        detail_transmisi = 'Punch VT2+ CVT / Hyundai-Powertech 4AT',
        oli_transmisi = 'Proton CVT Fluid / ATF SP-III (Kapasitas: ±4.0 L)',
        updated_at = NOW()
      WHERE id IN (7453, 7454, 7455);
    `);

    // DFSK Gelora (Bensin DK15)
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2020–sekarang',
        bahan_bakar = 'Bensin',
        kode_mesin = 'DK15-06 1.5L 4-Silinder DOHC 16V DVVT (Chongqing Sokon)',
        kapasitas_cc = '1498 cc',
        viskositas_oli = '5W-30 / 10W-40 API SN',
        standar_oli = 'API SN / CF — Semi-Synthetic',
        kapasitas_oli = '3.5 L (Drain + Filter) / 3.2 L (tanpa filter)',
        tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed (RWD Komersial)',
        oli_transmisi = 'SAE 80W-90 GL-4 (Kapasitas: ±2.2 L)',
        tipe_power_steering = 'Elektrik (EPS)',
        fluida_power_steering = 'Tidak memerlukan fluida (Electric Power Steering)',
        ukuran_ban = '185/80 R14C',
        tipe_aki = 'NS40ZL / 40B19L',
        updated_at = NOW()
      WHERE id = 7139;
    `);

    // Volvo S60 & S80
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2015–2019 (Y283)',
        kode_mesin = 'Volvo B4204T11 2.0L 4-Silinder DOHC 16V Drive-E Turbo (245 HP)',
        kapasitas_cc = '1969 cc',
        viskositas_oli = '0W-20 (Volvo VCC RBS0-2AE)',
        standar_oli = 'Volvo VCC RBS0-2AE / ACEA C5 — Low Friction Synthetic',
        kapasitas_oli = '5.6 L (Drain + Filter)',
        tipe_transmisi = 'AT 8-speed',
        detail_transmisi = 'Aisin AW TG-81SC 8-Speed Automatic (Geartronic)',
        oli_transmisi = 'Volvo ATF AW-1 (Kapasitas: ±7.0 L)',
        tipe_aki = 'DIN 80 / AGM 80Ah (LN4)',
        ukuran_ban = '235/45 R18',
        updated_at = NOW()
      WHERE id = 7512;

      UPDATE kendaraan SET
        tahun = '2006–2016 (AS)',
        kode_mesin = 'Volvo B5254T6 2.5L 5-Silinder DOHC 20V Turbocharged (200 HP)',
        kapasitas_cc = '2521 cc',
        viskositas_oli = '5W-30 (ACEA A5/B5)',
        standar_oli = 'ACEA A5/B5 — Full Synthetic',
        kapasitas_oli = '5.8 L (Drain + Filter)',
        tipe_transmisi = 'AT 6-speed',
        detail_transmisi = 'Aisin AW TF-80SC 6-Speed Automatic Geartronic',
        oli_transmisi = 'Volvo ATF (JWS 3309 spec, Kapasitas: ±7.0 L)',
        tipe_aki = 'DIN 74 / DIN 80 (57412)',
        ukuran_ban = '225/50 R17',
        updated_at = NOW()
      WHERE id = 7513;
    `);

    // BAIC BJ40 Plus
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2024–sekarang',
        kode_mesin = 'Saab-derived B201R 2.0L 4-Silinder DOHC 16V Turbocharged Bensin',
        kapasitas_cc = '1981 cc',
        viskositas_oli = '5W-30 / 5W-40 API SP / ACEA A3/B4',
        standar_oli = 'API SP / ACEA A3/B4 — Full Synthetic',
        kapasitas_oli = '5.5 L (Drain + Filter)',
        tipe_transmisi = 'AT 8-speed',
        detail_transmisi = 'ZF 8HP50 8-Speed Automatic (Part-Time 4WD BorgWarner)',
        oli_transmisi = 'ZF LifeguardFluid 8 (Kapasitas: ±8.5 L)',
        tipe_power_steering = 'Hidrolik',
        fluida_power_steering = 'ATF Dexron VI / Power Steering Fluid (1.2 L)',
        ukuran_ban = '265/65 R17 All-Terrain',
        merek_ban_oem = 'Cooper Discoverer ATS / Chaoyang AT',
        tipe_aki = 'DIN 74 / DIN 80 (75Ah - 80Ah)',
        updated_at = NOW()
      WHERE id = 7619;
    `);

    // Geely (Coolray, Okavango, Starray EM-i)
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2020–sekarang',
        kode_mesin = 'Geely BHE15-EFZ 1.5L 4-Silinder DOHC 16V Turbocharged Direct Injection',
        kapasitas_cc = '1499 cc',
        viskositas_oli = '0W-20 API SP / VCC RBS0-2AE',
        standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic',
        kapasitas_oli = '4.5 L (Drain + Filter)',
        tipe_transmisi = 'Dual Clutch (DCT)',
        detail_transmisi = '7-Speed Wet Dual Clutch Transmission (7DCT)',
        oli_transmisi = 'Geely Genuine Dual Clutch Fluid (Kapasitas: ±4.0 L)',
        updated_at = NOW()
      WHERE id = 7576;

      UPDATE kendaraan SET
        tahun = '2021–sekarang',
        kode_mesin = 'Geely JLH-3G15TD 1.5L Turbo + 48V Electric Motor Synergy (Mild Hybrid)',
        kapasitas_cc = '1477 cc',
        viskositas_oli = '0W-20 API SP / VCC RBS0-2AE',
        standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '5.6 L (Drain + Filter)',
        tipe_transmisi = 'Dual Clutch (DCT)',
        detail_transmisi = '7-Speed Wet Dual Clutch Transmission',
        oli_transmisi = 'Geely DCT Fluid (Kapasitas: ±4.2 L)',
        updated_at = NOW()
      WHERE id = 7577;

      UPDATE kendaraan SET
        tahun = '2024–sekarang',
        kode_mesin = 'Geely BHE15-BFZ 1.5L Dedicated Hybrid Engine + Motor Listrik EM-i (NordThor PHEV)',
        kapasitas_cc = '1499 cc',
        viskositas_oli = '0W-20 API SP / ILSAC GF-6A',
        standar_oli = 'API SP / ILSAC GF-6A — Low Viscosity Synthetic',
        kapasitas_oli = '4.0 L (Drain + Filter)',
        tipe_transmisi = 'DHT (Dedicated Hybrid)',
        detail_transmisi = 'Dedicated Hybrid Transmission (DHT Pro 3-Speed)',
        oli_transmisi = 'Geely DHT Fluid (Kapasitas: ±3.5 L)',
        updated_at = NOW()
      WHERE id = 7575;
    `);

    // GWM (Haval H6, Haval Jolion)
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2023–sekarang',
        kode_mesin = 'Great Wall GW4B15 1.5L Turbo DOHC 16V + Dual Motor Listrik (HEV)',
        kapasitas_cc = '1499 cc',
        viskositas_oli = '0W-20 API SP / ACEA C5',
        standar_oli = 'API SP / ACEA C5 — GWM OEM Spec',
        kapasitas_oli = '4.0 L (Drain + Filter)',
        tipe_transmisi = 'DHT (Dedicated Hybrid)',
        detail_transmisi = '2-Speed Dedicated Hybrid Transmission (DHT)',
        oli_transmisi = 'GWM DHT Fluid (Kapasitas: ±3.8 L)',
        tipe_aki = 'DIN 60 / LN2 12V Baterai Asesori',
        ukuran_ban = '225/55 R19',
        merek_ban_oem = 'Hankook Ventus S1 evo3 SUV',
        updated_at = NOW()
      WHERE id = 7602;

      UPDATE kendaraan SET
        tahun = '2024–sekarang',
        kode_mesin = 'Great Wall GW4G15 1.5L DOHC + Motor Listrik (HEV)',
        kapasitas_cc = '1497 cc',
        viskositas_oli = '0W-20 API SP / ACEA C5',
        standar_oli = 'API SP / ACEA C5',
        kapasitas_oli = '3.8 L (Drain + Filter)',
        tipe_transmisi = 'DHT',
        detail_transmisi = 'Dedicated Hybrid Transmission (DHT)',
        oli_transmisi = 'GWM DHT Fluid (Kapasitas: ±3.5 L)',
        ukuran_ban = '215/60 R17 / 225/55 R18',
        tipe_aki = 'DIN 55 / LN2 12V',
        updated_at = NOW()
      WHERE id = 7601;
    `);

    // Mazda BT-50 & Chery Himla & Isuzu Trooper
    await client.query(`
      UPDATE kendaraan SET
        tahun = '2012–2020 (UP/UR)',
        kode_mesin = 'Mazda MZ-CD 2.2L / 3.2L Turbo Diesel (Ford Duratorq / Isuzu 4JJ3)',
        kapasitas_cc = '2198 cc / 3198 cc',
        viskositas_oli = '5W-30 ACEA C2/C3 / API CJ-4',
        standar_oli = 'ACEA C2 / C3 — Low SAPS Synthetic',
        kapasitas_oli = '8.5 L (3.2L) / 7.0 L (2.2L)',
        tipe_transmisi = 'Manual 6-speed / AT 6-speed',
        detail_transmisi = 'Manual 6-Speed / 6-Speed AT 4x4 Part-Time',
        oli_transmisi = 'MT: 75W-90 GL-4 (2.7 L) / AT: Mercon LV (9.0 L)',
        updated_at = NOW()
      WHERE id IN (6964, 6965);

      UPDATE kendaraan SET
        tahun = '2010–2018',
        bahan_bakar = 'Bensin',
        kode_mesin = 'Chery Acteco SQR477F 1.5L 4-Silinder SOHC 16V EFI',
        kapasitas_cc = '1497 cc',
        viskositas_oli = '10W-40 / 5W-30 API SN',
        standar_oli = 'API SN / CF',
        kapasitas_oli = '3.8 L (Drain + Filter)',
        tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed (RWD Pick-Up)',
        oli_transmisi = 'SAE 80W-90 GL-4 (2.1 L)',
        tipe_aki = 'NS40Z',
        updated_at = NOW()
      WHERE id = 7117;

      UPDATE kendaraan SET
        tahun = '1988–1998 (UBS55)',
        bahan_bakar = 'Diesel',
        kode_mesin = 'Isuzu 4JB1-T 2.8L 4-Silinder Turbo Diesel Direct Injection',
        kapasitas_cc = '2771 cc',
        viskositas_oli = '15W-40 API CI-4 / CH-4',
        standar_oli = 'API CI-4 / CH-4 (Isuzu Heavy Duty Diesel Engine Oil)',
        kapasitas_oli = '6.5 L (dengan filter) / 6.0 L (tanpa filter)',
        tipe_transmisi = 'Manual 5-speed (4x4)',
        detail_transmisi = 'Isuzu MSG 5-Speed Manual + Transfer Case 4WD Part-Time',
        oli_transmisi = 'SAE 15W-40 Engine Oil / 75W-90 GL-4 (2.8 L)',
        tipe_aki = 'N70Z / 95D31R (80Ah)',
        updated_at = NOW()
      WHERE id = 7211;
    `);

    // Bersihkan placeholder aftermarket di DAIHATSU, HONDA, MAZDA
    await client.query(`
      UPDATE kendaraan SET rekomendasi_aftermarket = 'Oli Mesin: Daihatsu Genuine Oil (DGO) 0W-20 / Shell Helix Eco 0W-20. Busi: Denso Iridium IXU22. Aki: GS Astra 34B19R.' WHERE id IN (6460, 6461);
      UPDATE kendaraan SET rekomendasi_aftermarket = 'Oli Mesin: Honda E-Pro Gold 0W-20 / Motul H-Tech 100 Plus 0W-20. Busi: NGK Laser Iridium DILZKAR7C11S. Aki: GS Astra NS40ZL.' WHERE id = 6518;
      UPDATE kendaraan SET rekomendasi_aftermarket = 'Oli Mesin: Honda E-Pro Blue 5W-30 / Shell Helix Ultra 5W-30. Busi: NGK IZFR6K11. Aki: GS Astra 34B19L.' WHERE id = 6505;
      UPDATE kendaraan SET rekomendasi_aftermarket = 'Oli Mesin: Shell Rimula R4 X 15W-40 / Castrol CRB Multi 15W-40. Filter Oli: Sakura C-1701. Aki: GS Astra N70Z.' WHERE id = 6589;
    `);

    await client.query('COMMIT');
    console.log('\n🎉 SEMUA PEMBARUAN & AUDIT BERHASIL DILAKUKAN DAN DI-COMMIT KE DATABASE!\n');

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Terjadi kesalahan, transaksi dibatalkan (ROLLBACK):', err);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

runOverhaul().catch(console.error);
