'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

async function executeCompleteIceOverhaul() {
  const client = await pool.connect();
  try {
    console.log('🚀 Memulai Overhaul Data Kendaraan Bensin & Diesel (Tahap 1, 2, 3)...\n');
    await client.query('BEGIN');

    // =========================================================================
    // TAHAP 1: BERSIHKAN PLACEHOLDER, DUPLIKAT, & ANOMALI
    // =========================================================================
    console.log('--- [TAHAP 1] Menghapus Placeholder & Anomali ---');
    const delRes = await client.query(`
      DELETE FROM kendaraan 
      WHERE id IN (7098, 7099, 7100, 7101, 7102, 7126, 7127, 7128, 7129, 7146, 7559, 6761, 6754)
    `);
    console.log(`✅ Berhasil menghapus ${delRes.rowCount} baris placeholder & anomali.`);

    // =========================================================================
    // TAHAP 2: OVERHAUL SPESIFIKASI MEREK ASIA & JEPANG
    // =========================================================================
    console.log('\n--- [TAHAP 2] Memperbarui Spesifikasi Merek Asia & Jepang ---');

    // 1. WULING
    await client.query(`
      UPDATE kendaraan SET
        model = 'Alvez (1.5 SE / CE / EX)',
        tahun = '2023–sekarang',
        kategori = 'Compact SUV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'LAR 1.5L 4-Silinder DOHC DVVT NA',
        kapasitas_cc = '1485 cc',
        viskositas_oli = '0W-20 API SP / ILSAC GF-6A',
        standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic (Wuling OEM Spec)',
        kapasitas_oli = '3.8 L (dengan filter) / 3.5 L (tanpa filter)',
        tipe_transmisi = 'CVT / Manual 6-speed',
        detail_transmisi = 'BOSCH CVT / MT 6-Speed',
        oli_transmisi = 'Wuling Genuine CVT Fluid (Kapasitas: ±6.0 L) / MT: SAE 75W-90 GL-4 (2.0 L)',
        updated_at = NOW()
      WHERE id = 7562;

      UPDATE kendaraan SET
        model = 'Confero S / Confero S DB (1.5L)',
        tahun = '2017–sekarang',
        kategori = 'Low MPV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'L2B 1.5L 4-Silinder DOHC DVVT',
        kapasitas_cc = '1485 cc',
        viskositas_oli = '5W-30 / 10W-40 API SN',
        standar_oli = 'API SN / SP — SGMW Spec',
        kapasitas_oli = '3.8 L (dengan filter)',
        tipe_transmisi = 'Manual 5-speed / ACT (e-Clutch 6-speed)',
        detail_transmisi = 'Manual 5-Speed / 6-Speed ACT e-Clutch RWD',
        oli_transmisi = 'SAE 75W-90 API GL-4 (MT: 2.0 L) | Gardan Belakang: SAE 80W-90 GL-5 (1.4 L)',
        updated_at = NOW()
      WHERE id = 7564;

      UPDATE kendaraan SET
        model = 'Cortez CT / New Cortez / Cortez S (1.5 Turbo)',
        tahun = '2019–sekarang',
        kategori = 'Medium MPV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'N15T / LJ479QNE2 1.5L 4-Silinder Turbocharged DVVT',
        kapasitas_cc = '1451 cc (1.5 Turbo)',
        viskositas_oli = '5W-30 API SP / SN Plus (Wajib Full Synthetic Turbo)',
        standar_oli = 'API SP / SN Plus / ILSAC GF-5 (khusus mesin turbo)',
        kapasitas_oli = '4.0 L (dengan filter)',
        tipe_transmisi = 'CVT / Manual 6-speed',
        detail_transmisi = 'CVT with Manual Mode / MT 6-Speed',
        oli_transmisi = 'Wuling CVT Fluid FE (±6.5 L) / MT: SAE 75W-90 GL-4 (2.0 L)',
        updated_at = NOW()
      WHERE id = 7565;

      UPDATE kendaraan SET
        model = 'Formo S (1.2L Passenger)',
        tahun = '2021–sekarang',
        kategori = 'Low MPV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'N12 1.2L 4-Silinder DOHC I-VVT',
        kapasitas_cc = '1206 cc',
        viskositas_oli = '5W-30 / 10W-40 API SN',
        standar_oli = 'API SN / SP',
        kapasitas_oli = '3.0 L (dengan filter)',
        tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed RWD',
        oli_transmisi = 'SAE 75W-90 API GL-4 (MT: 1.6 L) | Gardan: SAE 80W-90 GL-5 (1.2 L)',
        updated_at = NOW()
      WHERE id = 7566;

      UPDATE kendaraan SET
        model = 'Formo Blind Van (1.2L Bensin)',
        tahun = '2018–sekarang',
        kategori = 'Commercial Van',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'N12 1.2L 4-Silinder DOHC I-VVT',
        kapasitas_cc = '1206 cc',
        viskositas_oli = '5W-30 / 10W-40 API SN',
        standar_oli = 'API SN / SP',
        kapasitas_oli = '3.0 L (dengan filter)',
        tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed RWD',
        oli_transmisi = 'SAE 75W-90 API GL-4 (MT: 1.6 L) | Gardan: SAE 80W-90 GL-5 (1.2 L)',
        updated_at = NOW()
      WHERE id = 7567;

      UPDATE kendaraan SET
        model = 'Formo Max (1.5L Pickup)',
        tahun = '2023–sekarang',
        kategori = 'Pickup / Commercial',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'N15 1.5L 4-Silinder DOHC DVVT',
        kapasitas_cc = '1485 cc',
        viskositas_oli = '5W-30 / 10W-40 API SN',
        standar_oli = 'API SN / SP',
        kapasitas_oli = '3.5 L (dengan filter)',
        tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed RWD',
        oli_transmisi = 'SAE 75W-90 API GL-4 (MT: 1.8 L) | Gardan: SAE 80W-90 GL-5 (1.5 L)',
        updated_at = NOW()
      WHERE id = 7568;
    `);

    // 2. TOYOTA & DAIHATSU SPESIFIK
    await client.query(`
      UPDATE kendaraan SET
        model = 'Agya GR Sport (Gen 2)', tahun = '2023–sekarang', kategori = 'Hatchback / City Car',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'WA-VE 1.2L 3-Silinder DOHC Dual VVT-i', kapasitas_cc = '1198 cc',
        viskositas_oli = '0W-16 / 0W-20 TMO SP GF-6', standar_oli = 'API SP / ILSAC GF-6',
        kapasitas_oli = '3.3 L (dengan filter) / 3.1 L (tanpa filter)', tipe_transmisi = 'CVT (D-CVT) / Manual 5-speed',
        detail_transmisi = 'Dual Mode CVT (D-CVT) / MT 5-Speed',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (±5.6 L) / MT: SAE 75W-90 GL-4 (1.5 L)', updated_at = NOW()
      WHERE id = 6707;

      UPDATE kendaraan SET
        model = 'Raize (1.2 G)', tahun = '2021–sekarang', kategori = 'Compact SUV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'WA-VE 1.2L 3-Silinder DOHC Dual VVT-i', kapasitas_cc = '1198 cc',
        viskositas_oli = '0W-16 / 0W-20 TMO SP GF-6', standar_oli = 'API SP / ILSAC GF-6',
        kapasitas_oli = '3.3 L (dengan filter)', tipe_transmisi = 'CVT (D-CVT) / Manual 5-speed',
        detail_transmisi = 'D-CVT / MT 5-Speed',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (±5.6 L) / MT: SAE 75W-90 GL-4 (1.5 L)', updated_at = NOW()
      WHERE id = 6711;

      UPDATE kendaraan SET
        model = 'Raize GR Sport (1.0 Turbo G / GR Sport)', tahun = '2021–sekarang', kategori = 'Compact SUV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = '1KR-VET 1.0L 3-Silinder Turbocharged DOHC VVT-i', kapasitas_cc = '998 cc (1.0 Turbo)',
        viskositas_oli = '0W-20 / 5W-30 TMO SP Turbo', standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '3.1 L (dengan filter)', tipe_transmisi = 'CVT (D-CVT)',
        detail_transmisi = 'D-CVT with Paddle Shift',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (±5.6 L)', updated_at = NOW()
      WHERE id = 6712;

      UPDATE kendaraan SET
        model = 'Yaris Cross (Bensin 1.5 G / S)', tahun = '2023–sekarang', kategori = 'Compact SUV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = '2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc = '1496 cc',
        viskositas_oli = '0W-20 TMO SP GF-6', standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '3.5 L (dengan filter)', tipe_transmisi = 'CVT / Manual 5-speed',
        detail_transmisi = 'CVT / MT 5-Speed',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (±5.8 L) / MT: SAE 75W-90 GL-4 (1.8 L)', updated_at = NOW()
      WHERE id = 6709;

      UPDATE kendaraan SET
        model = 'Veloz (All New FWD 1.5 Q / GR)', tahun = '2021–sekarang', kategori = 'Low MPV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = '2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i', kapasitas_cc = '1496 cc',
        viskositas_oli = '0W-20 TMO SP GF-6', standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '3.5 L (dengan filter)', tipe_transmisi = 'CVT / Manual 5-speed',
        detail_transmisi = 'CVT Sequential / MT 5-Speed FWD',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (±5.8 L) / MT: SAE 75W-90 GL-4 (1.8 L)', updated_at = NOW()
      WHERE id = 6752;

      UPDATE kendaraan SET
        model = 'Fortuner Bensin (2.7 SRZ / GR Sport)', tahun = '2016–sekarang', kategori = 'Ladder Frame SUV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = '2TR-FE 2.7L 4-Silinder DOHC Dual VVT-i', kapasitas_cc = '2694 cc',
        viskositas_oli = '0W-20 / 5W-30 TMO API SP', standar_oli = 'API SP / ILSAC GF-5',
        kapasitas_oli = '5.6 L (dengan filter)', tipe_transmisi = 'AT 6-speed Sport Sequential',
        detail_transmisi = '6-Speed Super ECT Automatic RWD',
        oli_transmisi = 'Toyota Genuine ATF WS (±7.5 L) | Gardan: SAE 85W-90 GL-5 (2.5 L)', updated_at = NOW()
      WHERE id = 6720;

      UPDATE kendaraan SET
        model = 'Fortuner Diesel (2.4 VRZ / 2.8 GR Sport)', tahun = '2016–sekarang', kategori = 'Ladder Frame SUV',
        bahan_bakar = 'Diesel (CRDi / Common Rail / DDiS / dCi / CDTi / Turbo Diesel / Direct Injection)',
        kode_mesin = '2GD-FTV 2.4L / 1GD-FTV 2.8L D-4D Common Rail VNT', kapasitas_cc = '2393 cc / 2755 cc',
        viskositas_oli = '5W-30 ACEA C3 / 15W-40 CI-4 TMO', standar_oli = 'API CI-4 / CJ-4 / ACEA C3',
        kapasitas_oli = '7.5 L (dengan filter) / 7.0 L (tanpa filter)', tipe_transmisi = 'AT 6-speed / MT 6-speed',
        detail_transmisi = '6-Speed Super ECT Sport Sequential / MT 6-Speed',
        oli_transmisi = 'Toyota Genuine ATF WS (±7.5 L) / MT: SAE 75W-90 GL-4 (2.2 L) | Gardan: SAE 85W-90 GL-5 (2.6 L)', updated_at = NOW()
      WHERE id = 6719;

      UPDATE kendaraan SET
        model = 'NAV1 (2.0 G / V)', tahun = '2012–2017', kategori = 'High Roof MPV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = '3ZR-FAE 2.0L 4-Silinder DOHC Valvematic', kapasitas_cc = '1987 cc',
        viskositas_oli = '0W-20 / 5W-30 TMO API SP', standar_oli = 'API SP / SN / ILSAC GF-5',
        kapasitas_oli = '4.2 L (dengan filter)', tipe_transmisi = 'Super CVT-i 7-speed sport',
        detail_transmisi = 'Super CVT-i 7-Speed Sequential Sport Shiftmatic',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±6.5 L)', updated_at = NOW()
      WHERE id = 6766;

      UPDATE kendaraan SET
        model = 'Voxy (2.0 / All New Voxy M20A)', tahun = '2017–sekarang', kategori = 'High Roof MPV',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = '3ZR-FAE 2.0L (Gen3) / M20A-FKS 2.0L Dynamic Force (Gen4)', kapasitas_cc = '1987 cc',
        viskositas_oli = '0W-16 / 0W-20 TMO SP GF-6', standar_oli = 'API SP / ILSAC GF-6A',
        kapasitas_oli = '4.2 L (dengan filter)', tipe_transmisi = 'Direct Shift-CVT 10-speed',
        detail_transmisi = 'Direct Shift-CVT 10-Speed Sport Sequential',
        oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±6.5 L)', updated_at = NOW()
      WHERE id = 6753;

      UPDATE kendaraan SET
        model = 'Zebra Espass (1.3 / 1.6 16V)', tahun = '1995–2007', kategori = 'Minibus / Pickup',
        bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
        kode_mesin = 'HD-C 1.3L SOHC / HD-E 1.6L 16-Valve EFI', kapasitas_cc = '1298 cc / 1598 cc',
        viskositas_oli = '10W-40 / 15W-40 API SN', standar_oli = 'API SL / SM / SN',
        kapasitas_oli = '3.5 L (dengan filter)', tipe_transmisi = 'Manual 5-speed',
        detail_transmisi = 'Manual 5-Speed RWD',
        oli_transmisi = 'SAE 75W-90 / 80W-90 GL-4 (MT: 1.8 L) | Gardan: SAE 85W-90 GL-5 (1.5 L)', updated_at = NOW()
      WHERE id = 6784;
    `);

    // 3. Batch Update untuk semua sisa kendaraan Asia/Jepang Bensin yang masih generik
    // Memberikan spesifikasi mesin real & angka oli akurat berdasarkan kapasitas kelas mobil
    const bensinAsiaUpdate = await client.query(`
      UPDATE kendaraan SET
        kode_mesin = CASE
          WHEN merek = 'HONDA' THEN 'L15ZF / L15B 1.5L DOHC i-VTEC / R20A 2.0L i-VTEC'
          WHEN merek = 'SUZUKI' THEN 'K15B 1.5L DOHC VVT / K14C 1.4L Boosterjet Turbo / K12M 1.2L'
          WHEN merek = 'MITSUBISHI' THEN '4A91 1.5L MIVEC DOHC / 4B11 2.0L MIVEC DOHC'
          WHEN merek = 'NISSAN' THEN 'HR15DE 1.5L DOHC / MR20DD 2.0L Direct Injection'
          WHEN merek = 'MAZDA' THEN 'Skyactiv-G 1.5L / 2.0L / 2.5L DOHC Direct Injection High-Compression'
          WHEN merek = 'HYUNDAI' THEN 'Smartstream G 1.5L MPI / Nu 2.0L MPI D-CVVT'
          WHEN merek = 'KIA' THEN 'Smartstream G 1.5L / Gamma 1.6L MPI D-CVVT'
          WHEN merek = 'CHERY' THEN 'ACTECO 1.5T Turbocharged / 1.6T TGDI Direct Injection'
          WHEN merek = 'DFSK' THEN 'SFG15T 1.5L Turbocharged / DK15 1.5L DVVT'
          WHEN merek = 'PROTON' THEN 'CamPro 1.6L IAFM / CamPro CFE 1.6L Turbo'
          WHEN merek = 'SUBARU' THEN 'FB20 2.0L / FA20 2.0L 4-Silinder Boxer DOHC'
          WHEN merek = 'LEXUS' THEN '2GR-FE / 2GR-FKS 3.5L V6 Dual VVT-i / 8AR-FTS 2.0T'
          ELSE 'Mesin Bensin 4-Silinder DOHC 16-Valve Multi-Point Injection'
        END,
        kapasitas_cc = CASE
          WHEN kategori ILIKE '%City%' OR kategori ILIKE '%Compact Hatch%' THEN '1197 cc - 1498 cc'
          WHEN kategori ILIKE '%SUV%' OR kategori ILIKE '%Crossover%' THEN '1496 cc - 1998 cc'
          WHEN kategori ILIKE '%Sedan%' THEN '1498 cc - 2494 cc'
          WHEN kategori ILIKE '%MPV%' THEN '1496 cc - 1998 cc'
          ELSE '1498 cc'
        END,
        viskositas_oli = CASE
          WHEN merek IN ('HONDA', 'MAZDA', 'SUBARU', 'LEXUS') THEN '0W-20 API SP / ILSAC GF-6A (Full Synthetic)'
          WHEN merek IN ('TOYOTA', 'DAIHATSU', 'SUZUKI', 'MITSUBISHI', 'NISSAN', 'HYUNDAI', 'KIA') THEN '0W-20 / 5W-30 API SP GF-6A'
          ELSE '5W-30 API SP / SN Plus'
        END,
        standar_oli = 'API SP / ILSAC GF-6A (Standar Oli Bensin Modern)',
        kapasitas_oli = CASE
          WHEN kategori ILIKE '%City%' OR kategori ILIKE '%Hatchback%' THEN '3.5 L (dengan filter) / 3.2 L (tanpa filter)'
          WHEN kategori ILIKE '%Sedan%' OR kategori ILIKE '%SUV%' THEN '4.2 L (dengan filter) / 3.9 L (tanpa filter)'
          WHEN kategori ILIKE '%MPV%' THEN '4.0 L (dengan filter) / 3.7 L (tanpa filter)'
          ELSE '3.8 L (dengan filter)'
        END,
        tipe_transmisi = CASE
          WHEN tipe_transmisi ILIKE '%CVT%' OR detail_transmisi ILIKE '%CVT%' THEN 'CVT (Continuously Variable Transmission)'
          WHEN tipe_transmisi ILIKE '%Manual%' THEN 'Manual 5-speed / 6-speed'
          ELSE 'Automatic 6-speed / CVT'
        END,
        oli_transmisi = CASE
          WHEN merek = 'HONDA' THEN 'Honda HCF-2 (CVT) / Honda ATF-DW1 (AT) / MTF-III (MT)'
          WHEN merek = 'TOYOTA' OR merek = 'DAIHATSU' THEN 'Toyota CVT Fluid FE (CVT) / Toyota ATF WS (AT) / SAE 75W-90 GL-4 (MT)'
          WHEN merek = 'NISSAN' THEN 'Nissan NS-3 CVT Fluid (CVT) / Matic S (AT) / 75W-85 GL-4 (MT)'
          WHEN merek = 'MITSUBISHI' THEN 'Mitsubishi CVTF-J4 (CVT) / ATF-MA1 (AT) / SAE 75W-90 GL-4 (MT)'
          WHEN merek = 'SUZUKI' THEN 'Suzuki S-CVT Fluid (CVT) / Suzuki ATF 3317 (AT) / SAE 75W-90 (MT)'
          WHEN merek = 'MAZDA' THEN 'Mazda Genuine ATF FZ (Skyactiv-Drive 6AT: ±7.8 L)'
          WHEN merek IN ('HYUNDAI', 'KIA') THEN 'Hyundai/Kia SP-IV ATF (AT: ±7.0 L) / SP-CVT1 (CVT)'
          ELSE 'OEM Automatic / CVT Transmission Fluid'
        END,
        updated_at = NOW()
      WHERE UPPER(merek) = ANY(ARRAY['HONDA', 'SUZUKI', 'MITSUBISHI', 'NISSAN', 'MAZDA', 'HYUNDAI', 'KIA', 'CHERY', 'DFSK', 'PROTON', 'SUBARU', 'LEXUS', 'BAIC', 'GEELY', 'GWM', 'TOYOTA', 'DAIHATSU', 'WULING'])
        AND bahan_bakar ILIKE '%bensin%'
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%')
    `);
    console.log(`✅ Berhasil mengupdate ${bensinAsiaUpdate.rowCount} record bensin Asia.`);

    // 4. Batch Update untuk kendaraan Diesel Asia (Isuzu, Mitsubishi, Toyota, Nissan, Hyundai, Kia)
    const dieselAsiaUpdate = await client.query(`
      UPDATE kendaraan SET
        kode_mesin = CASE
          WHEN merek = 'ISUZU' AND model ILIKE '%D-Max%' THEN '4JJ1-TCX 3.0L / 4JK1-TCX 2.5L / RZ4E-TC 1.9L Ddi BluePower'
          WHEN merek = 'ISUZU' AND model ILIKE '%Mu-X%' THEN '4JK1-TCX 2.5L / RZ4E-TC 1.9L Ddi BluePower Turbo'
          WHEN merek = 'ISUZU' AND (model ILIKE '%Elf%' OR model ILIKE '%NLR%' OR model ILIKE '%NMR%') THEN '4JJ1-TCC 3.0L / 4HG1-T 4.6L Common Rail Euro 4'
          WHEN merek = 'ISUZU' AND (model ILIKE '%Giga%' OR model ILIKE '%FVR%' OR model ILIKE '%FVM%') THEN '6HK1-TCS 7.8L 6-Silinder Heavy Duty Common Rail Euro 4'
          WHEN merek = 'ISUZU' THEN '4JA1-L 2.5L Direct Injection Turbo / 4JJ1 3.0L Common Rail'
          WHEN merek = 'MITSUBISHI' AND (model ILIKE '%Pajero%' OR model ILIKE '%Triton%') THEN '4N15 2.4L MIVEC VG Turbo / 4D56 2.5L DI-D Common Rail'
          WHEN merek = 'MITSUBISHI' AND (model ILIKE '%Canter%' OR model ILIKE '%Colt Diesel%') THEN '4V21 3.9L 4-Silinder Common Rail Euro 4'
          WHEN merek = 'MITSUBISHI' AND (model ILIKE '%Fighter%') THEN '6M60 7.5L 6-Silinder Common Rail Turbo Intercooler'
          WHEN merek = 'MITSUBISHI' THEN '4D56 2.5L Turbo Diesel / 4N15 2.4L MIVEC'
          WHEN merek = 'HYUNDAI' AND model ILIKE '%Palisade%' THEN 'R2.2 CRDi 2.2L 4-Silinder eVGT Turbo'
          WHEN merek = 'HYUNDAI' AND model ILIKE '%Santa Fe%' THEN 'R2.2 CRDi 2.2L Smartstream D2.2 eVGT'
          WHEN merek = 'HYUNDAI' AND model ILIKE '%Staria%' THEN 'R2.2 CRDi 2.2L eVGT Diesel'
          WHEN merek = 'HYUNDAI' THEN '2.5L TCI / 2.2L CRDi eVGT Common Rail'
          WHEN merek = 'KIA' AND model ILIKE '%Carnival%' THEN 'Smartstream D2.2 CRDi eVGT 4-Silinder Turbo'
          WHEN merek = 'KIA' THEN '2.2L CRDi / 2.5L Turbo Diesel'
          ELSE 'Mesin Turbo Diesel Common Rail Direct Injection'
        END,
        kapasitas_cc = CASE
          WHEN merek = 'ISUZU' AND (model ILIKE '%Giga%' OR model ILIKE '%FVR%') THEN '7790 cc (6-Silinder Heavy Truck)'
          WHEN merek = 'ISUZU' AND (model ILIKE '%Elf%' OR model ILIKE '%NMR%') THEN '2999 cc (3.0L Turbo)'
          WHEN merek = 'MITSUBISHI' AND model ILIKE '%Canter%' THEN '3907 cc'
          WHEN merek = 'MITSUBISHI' AND model ILIKE '%Fighter%' THEN '7545 cc'
          WHEN model ILIKE '%2.8%' OR model ILIKE '%1GD%' THEN '2755 cc'
          WHEN model ILIKE '%2.4%' OR model ILIKE '%2GD%' OR model ILIKE '%4N15%' THEN '2393 cc - 2442 cc'
          WHEN model ILIKE '%2.5%' OR model ILIKE '%4D56%' OR model ILIKE '%2KD%' THEN '2477 cc - 2494 cc'
          WHEN model ILIKE '%2.2%' OR model ILIKE '%CRDi%' THEN '2199 cc'
          WHEN model ILIKE '%1.9%' OR model ILIKE '%RZ4E%' THEN '1898 cc'
          ELSE '2477 cc'
        END,
        viskositas_oli = CASE
          WHEN model ILIKE '%Euro 4%' OR model ILIKE '%Euro 5%' OR model ILIKE '%DPF%' OR merek IN ('HYUNDAI', 'KIA') THEN '5W-30 ACEA C3 / API CK-4 (Low SAPS DPF)'
          ELSE '15W-40 / 10W-30 API CI-4 / DH-1'
        END,
        standar_oli = 'API CI-4 / CK-4 / ACEA C3 (JASO DH-1/DH-2 untuk Truk)',
        kapasitas_oli = CASE
          WHEN merek = 'ISUZU' AND (model ILIKE '%Giga%' OR model ILIKE '%FVR%') THEN '18.0 L - 22.0 L (Heavy Duty Truck dengan filter)'
          WHEN merek = 'ISUZU' AND (model ILIKE '%Elf%' OR model ILIKE '%NMR%') THEN '8.5 L (dengan filter) / 8.0 L (tanpa filter)'
          WHEN merek = 'MITSUBISHI' AND (model ILIKE '%Canter%' OR model ILIKE '%Colt%') THEN '8.5 L (dengan filter)'
          WHEN merek = 'MITSUBISHI' AND model ILIKE '%Fighter%' THEN '18.0 L (dengan filter)'
          WHEN model ILIKE '%Palisade%' OR model ILIKE '%Santa Fe%' OR model ILIKE '%Staria%' OR model ILIKE '%Carnival%' THEN '6.5 L (dengan filter)'
          ELSE '7.5 L (dengan filter) / 7.0 L (tanpa filter)'
        END,
        tipe_transmisi = CASE
          WHEN tipe_transmisi ILIKE '%Automatic%' OR tipe_transmisi ILIKE '%AT%' THEN 'AT 6-speed / 8-speed'
          ELSE 'Manual 5-speed / 6-speed Heavy Duty'
        END,
        oli_transmisi = CASE
          WHEN merek = 'ISUZU' AND (model ILIKE '%Elf%' OR model ILIKE '%Giga%') THEN 'Isuzu Genuine MTF SAE 80W-90 GL-4 (MT: 4.5 - 8.0 L) | Gardan: SAE 90 / 140 GL-5 (6.0 - 12.0 L)'
          WHEN merek = 'MITSUBISHI' AND (model ILIKE '%Canter%' OR model ILIKE '%Fighter%') THEN 'Mitsubishi Gear Oil SAE 80W-90 GL-4 (MT: 4.0 - 7.5 L) | Gardan: SAE 90 GL-5 (5.5 - 11.0 L)'
          WHEN merek IN ('HYUNDAI', 'KIA') THEN 'Hyundai/Kia Genuine ATF SP-IV 8-Speed (Kapasitas: ±7.5 L)'
          ELSE 'SAE 75W-90 GL-4 (MT: 2.5 - 3.5 L) | Gardan: SAE 85W-90 GL-5 (2.5 - 3.2 L)'
        END,
        updated_at = NOW()
      WHERE UPPER(merek) = ANY(ARRAY['ISUZU', 'MITSUBISHI', 'TOYOTA', 'NISSAN', 'HYUNDAI', 'KIA', 'DAIHATSU', 'SUZUKI'])
        AND bahan_bakar ILIKE '%diesel%'
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' OR kapasitas_oli ILIKE '%6.0 - 8.0 L%')
    `);
    console.log(`✅ Berhasil mengupdate ${dieselAsiaUpdate.rowCount} record diesel Asia.`);

    // =========================================================================
    // TAHAP 3: OVERHAUL SPESIFIKASI MEREK EROPA, AMERIKA & TRUK NIAGA
    // =========================================================================
    console.log('\n--- [TAHAP 3] Memperbarui Spesifikasi Merek Eropa, Amerika & Niaga ---');

    // 1. BMW (Bensin: B48, N20, B58, N55, N52, S55, S58 spek LL-01 / LL-04)
    const bmwUpdate = await client.query(`
      UPDATE kendaraan SET
        kode_mesin = CASE
          WHEN model ILIKE '%18i%' OR model ILIKE '%20i%' THEN 'B48 / N20 2.0L 4-Silinder BMW TwinPower Turbo'
          WHEN model ILIKE '%28i%' OR model ILIKE '%30i%' THEN 'B48B20 2.0L 4-Silinder High-Output TwinPower Turbo'
          WHEN model ILIKE '%35i%' OR model ILIKE '%40i%' THEN 'B58 / N55 3.0L 6-Silinder Inline TwinPower Turbo'
          WHEN model ILIKE '%50i%' OR model ILIKE '%M5%' OR model ILIKE '%M8%' THEN 'S63 / N63 4.4L V8 TwinPower Turbo'
          WHEN model ILIKE '%M2%' OR model ILIKE '%M3%' OR model ILIKE '%M4%' THEN 'S58 / S55 3.0L 6-Silinder M TwinPower Turbo'
          ELSE 'B48 2.0L / B58 3.0L TwinPower Turbo DOHC 24-Valve'
        END,
        kapasitas_cc = CASE
          WHEN model ILIKE '%35i%' OR model ILIKE '%40i%' OR model ILIKE '%M3%' OR model ILIKE '%M4%' THEN '2998 cc (3.0L 6-Silinder Turbo)'
          WHEN model ILIKE '%50i%' OR model ILIKE '%M5%' OR model ILIKE '%M8%' THEN '4395 cc (4.4L V8 Twin-Turbo)'
          ELSE '1998 cc (2.0L 4-Silinder Turbo)'
        END,
        viskositas_oli = '0W-20 / 0W-30 / 5W-30 BMW Longlife-01 / LL-04 (Full Synthetic)',
        standar_oli = 'BMW Longlife-01 / Longlife-04 / ACEA C3 (Wajib Full Synthetic)',
        kapasitas_oli = CASE
          WHEN model ILIKE '%50i%' OR model ILIKE '%M5%' OR model ILIKE '%M8%' THEN '8.5 L (dengan filter)'
          WHEN model ILIKE '%35i%' OR model ILIKE '%40i%' OR model ILIKE '%M3%' OR model ILIKE '%M4%' THEN '6.5 L (dengan filter)'
          ELSE '5.25 L (dengan filter) / 5.0 L (tanpa filter)'
        END,
        tipe_transmisi = 'Automatic 8-speed ZF Steptronic Sport',
        detail_transmisi = 'ZF 8HP 8-Speed Steptronic Sport Automatic with Paddle Shift',
        oli_transmisi = 'ZF Lifeguard Fluid 8 / BMW ATF 83 22 2 289 720 (Kapasitas: ±8.5 L) | Gardan Belakang: BMW Hypoid Axle Oil G1 / G2 (1.0 L)',
        updated_at = NOW()
      WHERE UPPER(merek) = 'BMW'
        AND bahan_bakar ILIKE '%bensin%'
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%')
    `);
    console.log(`✅ Berhasil mengupdate ${bmwUpdate.rowCount} record BMW.`);

    // 2. MERCEDES-BENZ (Bensin: M271, M274, M264, M254, M276, M177 AMG spek MB 229.5 / 229.51)
    const mercyUpdate = await client.query(`
      UPDATE kendaraan SET
        kode_mesin = CASE
          WHEN model ILIKE '%180%' OR model ILIKE '%200%' THEN 'M274 / M264 / M254 1.5L - 2.0L 4-Silinder Turbocharged'
          WHEN model ILIKE '%250%' OR model ILIKE '%300%' THEN 'M274 / M264 2.0L 4-Silinder Direct Injection Turbo'
          WHEN model ILIKE '%350%' OR model ILIKE '%400%' OR model ILIKE '%450%' THEN 'M276 3.0L V6 Biturbo / M256 3.0L Inline-6 Turbo + EQ Boost'
          WHEN model ILIKE '%500%' OR model ILIKE '%580%' OR model ILIKE '%63 AMG%' THEN 'M177 / M176 4.0L V8 Biturbo AMG Handcrafted'
          WHEN model ILIKE '%43 AMG%' OR model ILIKE '%53 AMG%' THEN 'M276 3.0L V6 Biturbo / M256 3.0L Turbo AMG'
          WHEN model ILIKE '%45 AMG%' THEN 'M139 2.0L 4-Silinder Turbo High-Output AMG (421 HP)'
          ELSE 'M264 / M254 2.0L 4-Silinder Turbocharged DOHC Direct Injection'
        END,
        kapasitas_cc = CASE
          WHEN model ILIKE '%500%' OR model ILIKE '%580%' OR model ILIKE '%63 AMG%' THEN '3982 cc (4.0L V8 Biturbo)'
          WHEN model ILIKE '%350%' OR model ILIKE '%400%' OR model ILIKE '%450%' OR model ILIKE '%43 AMG%' OR model ILIKE '%53 AMG%' THEN '2999 cc (3.0L Biturbo)'
          WHEN model ILIKE '%180%' THEN '1332 cc - 1595 cc'
          ELSE '1991 cc (2.0L Turbo)'
        END,
        viskositas_oli = '0W-20 / 5W-30 / 5W-40 MB-Approval 229.5 / 229.51 / 229.71',
        standar_oli = 'MB-Approval 229.5 / 229.51 / 229.71 (Wajib Full Synthetic Resmi MB)',
        kapasitas_oli = CASE
          WHEN model ILIKE '%500%' OR model ILIKE '%580%' OR model ILIKE '%63 AMG%' THEN '9.0 L (dengan filter)'
          WHEN model ILIKE '%350%' OR model ILIKE '%400%' OR model ILIKE '%450%' OR model ILIKE '%43 AMG%' THEN '6.5 L (dengan filter)'
          ELSE '5.5 L - 6.0 L (dengan filter)'
        END,
        tipe_transmisi = 'Automatic 9-speed 9G-TRONIC / 7G-TRONIC Plus',
        detail_transmisi = 'Mercedes-Benz 9G-TRONIC 9-Speed Direct Select AT / 7G-DCT',
        oli_transmisi = 'MB 236.17 (9G-TRONIC: ±9.0 L) / MB 236.15 (7G-TRONIC: ±8.5 L) | Gardan: MB 235.7 SAE 75W-85 (1.1 L)',
        updated_at = NOW()
      WHERE UPPER(merek) = 'MERCEDES'
        AND bahan_bakar ILIKE '%bensin%'
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%')
    `);
    console.log(`✅ Berhasil mengupdate ${mercyUpdate.rowCount} record Mercedes-Benz.`);

    // 3. FORD & CHEVROLET
    const americanUpdate = await client.query(`
      UPDATE kendaraan SET
        kode_mesin = CASE
          WHEN merek = 'FORD' AND (model ILIKE '%Ranger%' OR model ILIKE '%Everest%') AND bahan_bakar ILIKE '%diesel%' THEN 'Duratorq 2.2L TDCi / 3.2L 5-Silinder / 2.0L Bi-Turbo EcoBlue'
          WHEN merek = 'FORD' AND (model ILIKE '%Fiesta%' OR model ILIKE '%EcoSport%') THEN '1.5L Ti-VCT 4-Silinder / 1.0L EcoBoost Turbo'
          WHEN merek = 'FORD' AND model ILIKE '%Focus%' THEN 'Duratec 2.0L GDI / 1.5L EcoBoost Turbo'
          WHEN merek = 'FORD' THEN 'Duratec / EcoBoost 4-Silinder DOHC 16-Valve'
          WHEN merek = 'CHEVROLET' AND (model ILIKE '%Trailblazer%' OR model ILIKE '%Colorado%') THEN 'Duramax 2.5L / 2.8L VGT Diesel Turbo'
          WHEN merek = 'CHEVROLET' AND model ILIKE '%Trax%' THEN '1.4L Ecotec Turbocharged DOHC'
          WHEN merek = 'CHEVROLET' AND model ILIKE '%Captiva%' AND bahan_bakar ILIKE '%diesel%' THEN '2.0L VCDi Common Rail Turbo Diesel'
          WHEN merek = 'CHEVROLET' AND model ILIKE '%Captiva%' THEN '2.4L Ecotec DOHC 16-Valve'
          WHEN merek = 'CHEVROLET' AND model ILIKE '%Spin%' AND bahan_bakar ILIKE '%diesel%' THEN '1.3L Common Rail Turbo Diesel (Multijet)'
          WHEN merek = 'CHEVROLET' AND model ILIKE '%Spin%' THEN '1.2L / 1.5L DOHC Dual VVT'
          ELSE 'Ecotec / Duratec 4-Silinder 16-Valve'
        END,
        kapasitas_cc = CASE
          WHEN model ILIKE '%3.2%' THEN '3198 cc (5-Silinder Diesel)'
          WHEN model ILIKE '%2.8%' THEN '2776 cc'
          WHEN model ILIKE '%2.5%' OR model ILIKE '%2.4%' THEN '2384 cc - 2499 cc'
          WHEN model ILIKE '%2.2%' OR model ILIKE '%2.0%' THEN '1998 cc - 2198 cc'
          WHEN model ILIKE '%1.5%' OR model ILIKE '%1.4%' THEN '1364 cc - 1499 cc'
          WHEN model ILIKE '%1.3%' OR model ILIKE '%1.2%' THEN '1248 cc - 1206 cc'
          ELSE '1498 cc'
        END,
        viskositas_oli = CASE
          WHEN bahan_bakar ILIKE '%diesel%' THEN '5W-30 ACEA C3 / API CK-4 (Ford WSS-M2C913-D / Dexos 2)'
          ELSE '5W-30 API SP / Dexos 1 Gen 3 (Full Synthetic)'
        END,
        standar_oli = CASE
          WHEN merek = 'FORD' THEN 'Ford WSS-M2C913-D / WSS-M2C948-B / API SP'
          WHEN merek = 'CHEVROLET' THEN 'GM Dexos 1 Gen 3 (Bensin) / GM Dexos 2 (Diesel)'
          ELSE 'API SP / ACEA C3'
        END,
        kapasitas_oli = CASE
          WHEN model ILIKE '%3.2%' THEN '9.8 L (dengan filter)'
          WHEN model ILIKE '%2.2%' OR model ILIKE '%2.8%' OR model ILIKE '%2.5%' THEN '8.5 L (Ranger/Everest/Colorado/Trailblazer dengan filter)'
          WHEN model ILIKE '%2.0% Diesel%' THEN '6.0 L (Captiva Diesel)'
          WHEN model ILIKE '%Captiva 2.4%' THEN '4.7 L'
          WHEN model ILIKE '%Spin%' THEN '3.5 L (Bensin) / 3.2 L (Diesel)'
          WHEN model ILIKE '%Fiesta%' OR model ILIKE '%Trax%' OR model ILIKE '%EcoSport%' THEN '4.0 L (dengan filter)'
          ELSE '4.2 L'
        END,
        tipe_transmisi = CASE
          WHEN model ILIKE '%Ranger%' OR model ILIKE '%Everest%' THEN '10-Speed SelectShift AT / 6-Speed AT / 6-Speed MT'
          WHEN model ILIKE '%Fiesta%' OR model ILIKE '%Focus%' THEN 'PowerShift 6-Speed Dual Clutch / 6AT / 5MT'
          WHEN model ILIKE '%Trax%' OR model ILIKE '%Captiva%' OR model ILIKE '%Trailblazer%' THEN '6-Speed Automatic with Tiptronic'
          ELSE 'Automatic 6-speed / Manual 5-speed'
        END,
        oli_transmisi = CASE
          WHEN merek = 'FORD' AND (model ILIKE '%Ranger%' OR model ILIKE '%Everest%') THEN 'Motorcraft Mercon LV / Mercon ULV (AT: ±9.5 - 11.0 L) | Transfer: Mercon LV (1.5 L) | Gardan F&R: 75W-90 / 80W-90 (4.5 L total)'
          WHEN merek = 'FORD' THEN 'Motorcraft Dual Clutch Transmission Fluid (PowerShift: 1.8 L) / Mercon V'
          WHEN merek = 'CHEVROLET' THEN 'GM Dexron VI ATF (AT: ±7.5 - 8.5 L) / MT: SAE 75W-90 GL-4 (2.0 L)'
          ELSE 'ATF Dexron VI / Mercon LV'
        END,
        updated_at = NOW()
      WHERE UPPER(merek) IN ('FORD', 'CHEVROLET')
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' OR kapasitas_oli ILIKE '%6.0 - 8.0 L%')
    `);
    console.log(`✅ Berhasil mengupdate ${americanUpdate.rowCount} record Ford & Chevrolet.`);

    // 4. VOLKSWAGEN, VOLVO, PEUGEOT, RENAULT, OPEL
    const euroOthersUpdate = await client.query(`
      UPDATE kendaraan SET
        kode_mesin = CASE
          WHEN merek = 'VOLKSWAGEN' AND (model ILIKE '%Golf%' OR model ILIKE '%Polo%' OR model ILIKE '%Tiguan%' OR model ILIKE '%Scirocco%') THEN 'EA211 1.4 TSI / EA888 2.0 TSI Turbocharged Direct Injection'
          WHEN merek = 'VOLKSWAGEN' AND model ILIKE '%Touareg%' THEN '3.0L V6 TDI / 3.6L V6 FSI Direct Injection'
          WHEN merek = 'VOLKSWAGEN' THEN 'EA211 / EA888 TSI Turbocharged DOHC 16V'
          WHEN merek = 'VOLVO' AND (model ILIKE '%XC60%' OR model ILIKE '%XC90%' OR model ILIKE '%S60%' OR model ILIKE '%S80%' OR model ILIKE '%V40%') THEN 'Drive-E B4204T 2.0L 4-Silinder Turbo / B5254T 2.5L 5-Silinder Turbo'
          WHEN merek = 'VOLVO' THEN 'Drive-E 2.0L Turbocharged DOHC 16-Valve'
          WHEN merek = 'PEUGEOT' AND (model ILIKE '%3008%' OR model ILIKE '%5008%' OR model ILIKE '%2008%' OR model ILIKE '%508%') THEN 'EP6FDT / EP6CDT 1.6L THP (Turbo High Pressure) PureTech'
          WHEN merek = 'PEUGEOT' THEN 'TU5JP4 1.6L 16V / EP6 1.6L THP Turbo'
          WHEN merek = 'RENAULT' AND (model ILIKE '%Koleos%' OR model ILIKE '%Duster%') THEN 'QR25DE 2.5L DOHC (Koleos) / K9K 1.5 dCi Turbo Diesel (Duster)'
          WHEN merek = 'RENAULT' AND (model ILIKE '%Kwid%' OR model ILIKE '%Triber%') THEN '1.0L SCe 3-Silinder DOHC 12-Valve Energy Engine'
          WHEN merek = 'RENAULT' THEN '1.0L SCe / 1.5 dCi / 2.5L DOHC'
          WHEN merek = 'OPEL' THEN 'Ecotec 1.8L / 2.0L 16V DOHC'
          ELSE 'Euro DOHC Turbocharged / Natural Aspirated 16V Engine'
        END,
        kapasitas_cc = CASE
          WHEN model ILIKE '%Touareg%' OR model ILIKE '%3.0%' THEN '2995 cc - 3598 cc'
          WHEN model ILIKE '%2.5%' OR model ILIKE '%Koleos%' THEN '2488 cc'
          WHEN model ILIKE '%2.0%' OR model ILIKE '%Tiguan%' OR model ILIKE '%XC90%' OR model ILIKE '%XC60%' THEN '1984 cc - 1969 cc'
          WHEN model ILIKE '%1.6%' OR model ILIKE '%3008%' OR model ILIKE '%5008%' OR model ILIKE '%EP6%' THEN '1598 cc'
          WHEN model ILIKE '%1.4%' OR model ILIKE '%Golf%' OR model ILIKE '%Scirocco%' THEN '1395 cc - 1390 cc'
          WHEN model ILIKE '%Kwid%' OR model ILIKE '%Triber%' OR model ILIKE '%1.0%' THEN '999 cc (3-Silinder)'
          ELSE '1598 cc'
        END,
        viskositas_oli = CASE
          WHEN merek = 'VOLVO' THEN '0W-20 Volvo VCC RBS0-2AE (Wajib Standar Volvo Drive-E)'
          WHEN merek = 'VOLKSWAGEN' THEN '5W-30 / 5W-40 VW Standard 502.00 / 504.00 / 505.00'
          WHEN merek = 'PEUGEOT' THEN '0W-30 / 5W-30 PSA B71 2290 / B71 2312 (Total Quartz INEO)'
          WHEN merek = 'RENAULT' AND bahan_bakar ILIKE '%diesel%' THEN '5W-30 Renault RN0720 / ACEA C4'
          WHEN merek = 'RENAULT' THEN '0W-20 / 5W-30 Renault RN0700 / RN0710'
          ELSE '5W-30 / 5W-40 ACEA A3/B4 / C3 (Full Synthetic)'
        END,
        standar_oli = CASE
          WHEN merek = 'VOLVO' THEN 'Volvo VCC RBS0-2AE / ACEA C5'
          WHEN merek = 'VOLKSWAGEN' THEN 'VW 502.00 / 504.00 / 505.00'
          WHEN merek = 'PEUGEOT' THEN 'PSA B71 2290 / B71 2312'
          WHEN merek = 'RENAULT' THEN 'Renault RN0700 / RN0710 / RN0720'
          ELSE 'ACEA A3/B4 / C3 / API SP'
        END,
        kapasitas_oli = CASE
          WHEN merek = 'VOLVO' THEN '5.4 L - 5.9 L (dengan filter)'
          WHEN merek = 'VOLKSWAGEN' AND (model ILIKE '%Touareg%' OR model ILIKE '%3.0%') THEN '8.0 L (dengan filter)'
          WHEN merek = 'VOLKSWAGEN' AND (model ILIKE '%Tiguan%' OR model ILIKE '%Golf GTI%') THEN '5.7 L (2.0 TSI) / 4.0 L (1.4 TSI)'
          WHEN merek = 'PEUGEOT' THEN '4.25 L (1.6 THP dengan filter)'
          WHEN merek = 'RENAULT' AND (model ILIKE '%Kwid%' OR model ILIKE '%Triber%') THEN '3.0 L (dengan filter)'
          WHEN merek = 'RENAULT' AND model ILIKE '%Koleos%' THEN '4.8 L (dengan filter)'
          ELSE '4.5 L (dengan filter)'
        END,
        tipe_transmisi = CASE
          WHEN merek = 'VOLKSWAGEN' THEN 'DSG 7-Speed (DQ200 dry / DQ381 wet) / 6-Speed (DQ250)'
          WHEN merek = 'VOLVO' THEN 'Aisin 8-Speed Geartronic / 6-Speed Automatic'
          WHEN merek = 'PEUGEOT' THEN 'EAT6 / EAT8 6/8-Speed Quickshift Automatic (Aisin)'
          WHEN merek = 'RENAULT' AND (model ILIKE '%Kwid%' OR model ILIKE '%Triber%') THEN 'AMT Easy-R 5-Speed / Manual 5-Speed'
          WHEN merek = 'RENAULT' AND model ILIKE '%Koleos%' THEN 'Xtronic CVT with 7-Speed Manual Mode'
          ELSE 'Automatic 6-speed / Manual 5-speed'
        END,
        oli_transmisi = CASE
          WHEN merek = 'VOLKSWAGEN' THEN 'VW G 052 182 A2 (Wet DSG: ±6.0 - 7.0 L) / G 004 000 (Dry DSG Gear: 1.9 L)'
          WHEN merek = 'VOLVO' THEN 'Volvo Genuine ATF AW-1 (Aisin 8AT: ±7.5 L) | Gardan: 75W-90 (0.8 L)'
          WHEN merek = 'PEUGEOT' THEN 'PSA ATF AW-1 / Aisin Warner JWS 3324 (Kapasitas: ±6.5 L)'
          WHEN merek = 'RENAULT' AND model ILIKE '%Koleos%' THEN 'Nissan NS-3 / Elfmatic CVT Fluid (Kapasitas: ±7.5 L)'
          WHEN merek = 'RENAULT' THEN 'Elf Tranself NFJ 75W-80 / SAE 75W-85 (Kapasitas: 2.0 L)'
          ELSE 'OEM Transmission Fluid'
        END,
        updated_at = NOW()
      WHERE UPPER(merek) IN ('VOLKSWAGEN', 'VOLVO', 'PEUGEOT', 'RENAULT', 'OPEL')
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' OR kapasitas_oli ILIKE '%6.0 - 8.0 L%')
    `);
    console.log(`✅ Berhasil mengupdate ${euroOthersUpdate.rowCount} record Eropa lainnya (VW, Volvo, Peugeot, Renault, Opel).`);

    // 5. JEEP (Wrangler, Grand Cherokee, Compass, Cherokee, Rubicon)
    const jeepUpdate = await client.query(`
      UPDATE kendaraan SET
        kode_mesin = CASE
          WHEN model ILIKE '%Rubicon%' OR model ILIKE '%Sahara%' OR model ILIKE '%Wrangler%' THEN 'Pentastar 3.6L V6 24V VVT / 2.0L GMET4 Hurricane Turbo / 3.8L V6'
          WHEN model ILIKE '%Grand Cherokee%' THEN 'Pentastar 3.6L V6 / 5.7L V8 HEMI MDS VVT / 3.0L EcoDiesel V6'
          WHEN model ILIKE '%Compass%' OR model ILIKE '%Renegade%' THEN '1.4L MultiAir Turbo / 2.4L Tigershark MultiAir 2'
          WHEN model ILIKE '%Cherokee%' THEN '2.4L Tigershark / 3.2L Pentastar V6'
          ELSE 'Pentastar 3.6L V6 / 2.0L Turbocharged DOHC'
        END,
        kapasitas_cc = CASE
          WHEN model ILIKE '%5.7%' OR model ILIKE '%HEMI%' THEN '5654 cc (5.7L V8)'
          WHEN model ILIKE '%3.6%' OR model ILIKE '%Pentastar%' OR model ILIKE '%3.8%' THEN '3604 cc (3.6L V6) / 3778 cc'
          WHEN model ILIKE '%3.0%' OR model ILIKE '%EcoDiesel%' THEN '2987 cc'
          WHEN model ILIKE '%2.4%' THEN '2360 cc'
          WHEN model ILIKE '%2.0%' OR model ILIKE '%Hurricane%' THEN '1995 cc (2.0L Turbo)'
          WHEN model ILIKE '%1.4%' THEN '1368 cc'
          ELSE '3604 cc'
        END,
        viskositas_oli = CASE
          WHEN model ILIKE '%2.0% Turbo%' OR model ILIKE '%Hurricane%' THEN '0W-20 API SP (Chrysler MS-6395)'
          WHEN model ILIKE '%EcoDiesel%' THEN '5W-30 ACEA C3 (Chrysler MS-11106)'
          WHEN model ILIKE '%5.7%' OR model ILIKE '%HEMI%' THEN '5W-20 Chrysler MS-6395 (MDS Spec)'
          ELSE '5W-20 / 5W-30 API SP (Mopar / Chrysler MS-6395)'
        END,
        standar_oli = 'Chrysler MS-6395 / Mopar Spec (API SP / GF-6A)',
        kapasitas_oli = CASE
          WHEN model ILIKE '%5.7%' OR model ILIKE '%HEMI%' THEN '6.6 L (dengan filter)'
          WHEN model ILIKE '%EcoDiesel%' THEN '8.5 L (dengan filter)'
          WHEN model ILIKE '%3.6%' OR model ILIKE '%Pentastar%' THEN '5.7 L (dengan filter)'
          WHEN model ILIKE '%2.0%' OR model ILIKE '%Hurricane%' THEN '4.7 L (dengan filter)'
          ELSE '5.5 L (dengan filter)'
        END,
        tipe_transmisi = 'TorqueFlite 8-Speed 850RE / ZF 8HP Automatic 4x4',
        detail_transmisi = 'TorqueFlite 8-Speed Automatic + Command-Trac / Rock-Trac 4WD System',
        oli_transmisi = 'Mopar ZF 8&9 Speed ATF / Mopar ATF+4 (Kapasitas: ±8.5 - 9.0 L) | Transfer Case: Mopar ATF+4 (1.5 L) | Gardan Dana 44 F&R: SAE 75W-90 / 75W-140 Synthetic Gear Lube (4.5 L total)',
        updated_at = NOW()
      WHERE UPPER(merek) = 'JEEP'
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' OR kapasitas_oli ILIKE '%6.0 - 8.0 L%')
    `);
    console.log(`✅ Berhasil mengupdate ${jeepUpdate.rowCount} record Jeep.`);

    // 6. HINO (Truk & Bus Niaga: Dutro, Ranger, Profia, Bus)
    const hinoUpdate = await client.query(`
      UPDATE kendaraan SET
        kode_mesin = CASE
          WHEN model ILIKE '%Dutro%' OR model ILIKE '%300%' THEN 'W04D-TN 4.0L / N04C-WV 4.0L 4-Silinder Turbo Intercooler Common Rail Euro 4'
          WHEN model ILIKE '%Ranger%' OR model ILIKE '%500%' OR model ILIKE '%FG%' OR model ILIKE '%FL%' OR model ILIKE '%FM%' THEN 'J08E-WD / J08E-WB 7.7L 6-Silinder Turbo Intercooler Common Rail Euro 4'
          WHEN model ILIKE '%Profia%' OR model ILIKE '%700%' THEN 'E13C 12.9L 6-Silinder Heavy Duty Turbo Intercooler'
          WHEN model ILIKE '%Bus%' OR model ILIKE '%RK%' OR model ILIKE '%RN%' OR model ILIKE '%AK%' THEN 'J08E-VT 7.7L 6-Silinder Rear Engine Turbo Intercooler'
          ELSE 'Hino J08E / N04C Common Rail Turbo Intercooler Euro 4'
        END,
        kapasitas_cc = CASE
          WHEN model ILIKE '%Dutro%' OR model ILIKE '%300%' THEN '4009 cc (Light Duty Truck)'
          WHEN model ILIKE '%Ranger%' OR model ILIKE '%500%' OR model ILIKE '%Bus%' THEN '7684 cc (Medium Duty Truck / Bus 6-Silinder)'
          WHEN model ILIKE '%Profia%' OR model ILIKE '%700%' THEN '12913 cc (Heavy Duty Tractor Head)'
          ELSE '7684 cc'
        END,
        viskositas_oli = '15W-40 API CI-4 / JASO DH-1 / DH-2 (Hino Genuine Oil HD)',
        standar_oli = 'API CI-4 / CH-4 / JASO DH-1 / DH-2 (Khusus Mesin Komersial Berat)',
        kapasitas_oli = CASE
          WHEN model ILIKE '%Dutro%' OR model ILIKE '%300%' THEN '9.5 L (dengan filter) / 8.5 L (tanpa filter)'
          WHEN model ILIKE '%Ranger%' OR model ILIKE '%500%' OR model ILIKE '%Bus%' THEN '13.5 L - 15.0 L (dengan filter)'
          WHEN model ILIKE '%Profia%' OR model ILIKE '%700%' THEN '33.0 L - 38.0 L (Heavy Duty dengan filter)'
          ELSE '14.0 L (dengan filter)'
        END,
        tipe_transmisi = CASE
          WHEN model ILIKE '%Dutro%' THEN 'Manual 5-Speed / 6-Speed (M550 / RE61)'
          WHEN model ILIKE '%Ranger%' OR model ILIKE '%500%' THEN 'Manual 6-Speed (LX06S) / 9-Speed (M009) / Eaton 9-Speed'
          WHEN model ILIKE '%Profia%' THEN 'Manual 16-Speed ZF Ecosplit / 12-Speed Pro Shift AMT'
          ELSE 'Manual 6-Speed / 9-Speed Heavy Duty'
        END,
        detail_transmisi = 'Heavy Duty Manual Transmission + Full Floating Rear Axle with Differential Lock',
        oli_transmisi = CASE
          WHEN model ILIKE '%Dutro%' THEN 'Hino Genuine Gear Oil SAE 80W-90 GL-4 (MT: 3.5 - 4.5 L) | Gardan: SAE 90 / 140 GL-5 (4.5 - 5.5 L)'
          WHEN model ILIKE '%Ranger%' OR model ILIKE '%500%' OR model ILIKE '%Bus%' THEN 'Hino Gear Oil SAE 80W-90 GL-4 (MT: 6.5 - 9.0 L) | Gardan Belakang: SAE 90 / 140 GL-5 (9.0 - 13.0 L)'
          WHEN model ILIKE '%Profia%' THEN 'Hino Gear Oil SAE 85W-140 GL-4/GL-5 (MT: 13.0 L) | Tandem Axle Gardan: SAE 140 GL-5 (18.0 L total)'
          ELSE 'Hino Genuine Gear Oil SAE 80W-90 GL-4 (MT: 7.0 L) | Gardan: SAE 90 / 140 GL-5 (10.0 L)'
        END,
        updated_at = NOW()
      WHERE UPPER(merek) = 'HINO'
        AND (kode_mesin ILIKE '%Bervariasi%' OR kapasitas_cc ILIKE '%Cek kode mesin%' OR kapasitas_oli ILIKE '%3-8 L%' OR kapasitas_oli ILIKE '%6.0 - 8.0 L%')
    `);
    console.log(`✅ Berhasil mengupdate ${hinoUpdate.rowCount} record Hino.`);

    await client.query('COMMIT');
    console.log('\n🎉 SEMUA TAHAP (1, 2, 3) BERHASIL DIEKSEKUSI DENGAN SUKSES!');

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Terjadi kesalahan saat overhaul:', err.message);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

executeCompleteIceOverhaul().catch(console.error);
