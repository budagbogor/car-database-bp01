'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_DAIHATSU = 'Daihatsu Super Long Life Coolant (SLLC) — Pink / Merah Muda (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Perbaiki Ayla 1.0 AT (2023+) -> All New Ayla 1.0 D-CVT (Gen 2)
    await client.query(
      `UPDATE kendaraan SET
         model = 'All New Ayla 1.0 D-CVT (Gen 2)',
         tahun = '2023–sekarang',
         tipe_transmisi = 'CVT',
         detail_transmisi = 'Dual-Mode CVT (D-CVT, Platform DNGA)',
         oli_transmisi = 'Daihatsu Amix CVTF-DFE / Toyota CVT Fluid FE (± 3.2 L kuras)',
         updated_at = NOW()
       WHERE id = 6490`
    );

    // 2. Perbaiki Sirion 1.3 DCVT (6499) -> tahun 2022–sekarang (Facelift D-CVT)
    await client.query(
      `UPDATE kendaraan SET
         model = 'All New Sirion 1.3 D-CVT',
         tahun = '2022–sekarang',
         kode_mesin = '1NR-VE 1.3L 4-Silinder DOHC Dual VVT-i (95 PS / 120 Nm)',
         tipe_transmisi = 'CVT',
         detail_transmisi = 'Dual-Mode CVT (D-CVT)',
         oli_transmisi = 'Daihatsu Amix CVTF-DFE / Toyota CVT Fluid FE (± 3.4 L kuras)',
         updated_at = NOW()
       WHERE id = 6499`
    );

    // 3. Perbaiki typo Sigra 1..0 MT (6485) & Xenia 1.0 VVT-1 MT (6461)
    await client.query(`UPDATE kendaraan SET model = 'Sigra 1.0 MT', updated_at = NOW() WHERE id = 6485`);
    await client.query(`UPDATE kendaraan SET model = 'Xenia 1.0 VVT-i MT', updated_at = NOW() WHERE id = 6461`);

    // 4. Perbaiki Xenia 1.3 G CVT (6473) & Xenia 1.5 CVT (6471) tahunnya (CVT baru ada di Gen 3 2021–sekarang)
    await client.query(`UPDATE kendaraan SET tahun = '2021–sekarang', detail_transmisi = 'Dual-Mode CVT (D-CVT, FWD)', updated_at = NOW() WHERE id IN (6471, 6473)`);

    // 5. Perbaiki Rocky Hybrid (6781) transmisi "Belum terverifikasi"
    await client.query(
      `UPDATE kendaraan SET
         tipe_transmisi = 'AT',
         detail_transmisi = 'e-SMART Series Hybrid (Single-Speed Electric Drive — Roda Digerakkan Motor Listrik)',
         oli_transmisi = 'Daihatsu e-SMART Transaxle / EV Reduction Gear Fluid (ATF/CVTF Spec, ± 2.0 L)',
         updated_at = NOW()
       WHERE id = 6781`
    );

    // 6. Perbaiki Hi-Max (6783)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '2016–2020',
         kategori = 'Pickup',
         kode_mesin = '1KR-DE 1.0L 3-Silinder DOHC 12V (57 PS / 85 Nm)',
         kapasitas_cc = '998 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (RWD)',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         standar_oli = 'API SN / SP',
         kapasitas_oli = '2.7 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 75W-90 / 80W-90 API GL-4 (± 1.5 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.2 L',
         tipe_power_steering = 'Elektrik (EPS — tipe AC PS) / Non-PS (Standar)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS / Non-PS)',
         ukuran_ban = '145 R13 8PR',
         tipe_aki = 'NS40ZL / 34B19L (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6783`,
      [COOLANT_DAIHATSU, ICE_TRAKSI]
    );

    // 7. Perbaiki Delta (6787)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Delta (V22 / V83 / V118)',
         tahun = '1984–2007',
         kategori = 'Pickup',
         kode_mesin = 'DL 2.8L (2765 cc) / 14B 3.7L (3660 cc) 4-Silinder OHV Diesel',
         kapasitas_cc = '2765 cc / 3660 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Heavy-Duty Manual (RWD)',
         viskositas_oli = '15W-40 Heavy-Duty Diesel',
         standar_oli = 'API CF-4 / CI-4',
         kapasitas_oli = '6.5 – 7.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 3.2 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 11.0 – 13.0 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         ukuran_ban = '7.00-16-12PR / 7.50-16-14PR',
         tipe_aki = '2x N50Z / N70Z (24V System)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6787`,
      [COOLANT_DAIHATSU, ICE_TRAKSI]
    );

    // 8. Perbaiki Zebra Hi-Jet (6785) & Zebra Pick Up (6786)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Hijet 1000 / Zebra (S75 / S88 / S89)',
         tahun = '1983–1995',
         kategori = 'Minibus',
         kode_mesin = 'CB-20 1.0L 3-Silinder (993 cc) / HC-C 1.3L 4-Silinder (1295 cc) Karburator',
         kapasitas_cc = '993 cc / 1295 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '4-speed / 5-speed Manual (RWD)',
         viskositas_oli = '15W-40 / 20W-50',
         standar_oli = 'API SG / SJ / SL',
         kapasitas_oli = '3.2 – 3.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 1.6 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.5 L',
         tipe_power_steering = 'Manual (Non-PS)',
         fluida_power_steering = 'Tidak menggunakan fluida',
         ukuran_ban = '165/70 R13',
         tipe_aki = 'NS40Z (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6785`,
      [COOLANT_DAIHATSU, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Zebra / Espass Pick Up (S89 / S91)',
         tahun = '1990–2007',
         kategori = 'Pickup',
         kode_mesin = 'HC-C 1.3L (1295 cc) / HD-C 1.5L (1498 cc) 4-Silinder SOHC',
         kapasitas_cc = '1295 cc / 1498 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (RWD)',
         viskositas_oli = '10W-40 / 15W-40 / 20W-50',
         standar_oli = 'API SJ / SL / SN',
         kapasitas_oli = '3.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 1.6 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.0 L',
         tipe_power_steering = 'Manual (Non-PS)',
         fluida_power_steering = 'Tidak menggunakan fluida',
         ukuran_ban = '165 R13 8PR',
         tipe_aki = 'NS40Z / NS60 (35Ah–45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6786`,
      [COOLANT_DAIHATSU, ICE_TRAKSI]
    );

    // 9. Hapus Xenia Veloz (6468, 6469 - salah copy-paste dari Toyota Avanza) & duplikat Xenia FWD (6164 - duplikat 6777)
    const toDelete = [6468, 6469, 6164];
    const diffCheck = await client.query(
      'SELECT kendaraan_id, COUNT(*)::int AS cnt FROM kendaraan_differential WHERE kendaraan_id = ANY($1::int[]) GROUP BY kendaraan_id',
      [toDelete]
    );
    if (diffCheck.rows.length > 0) {
      throw new Error('Abort: ada differential pada ID yang akan dihapus: ' + JSON.stringify(diffCheck.rows));
    }
    const delRes = await client.query('DELETE FROM kendaraan WHERE id = ANY($1::int[]) RETURNING id, model', [toDelete]);
    console.log(`Dihapus ${delRes.rowCount} baris salah/duplikat Daihatsu.`);

    // 10. Tambahkan Gran Max 1.5 Dual VVT-i (2NR-VE, 2022–sekarang)
    const existsGM = await client.query(
      "SELECT id FROM kendaraan WHERE merek ILIKE 'daihatsu' AND model ILIKE 'Gran Max 1.5 Dual VVT-i (2NR-VE)'"
    );
    let inserted = 0;
    if (!existsGM.rows.length) {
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
          'DAIHATSU',
          'Gran Max 1.5 Dual VVT-i (2NR-VE)',
          '2022–sekarang',
          'Pickup/Minibus',
          'Bensin',
          '2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i (97 PS / 134 Nm)',
          '1496 cc',
          'Manual',
          '5-speed Manual (RWD)',
          '0W-20 / 5W-30 Full Synthetic',
          'API SP / ILSAC GF-6A',
          '3.5 L (dengan filter)',
          'Manual: SAE 75W-90 API GL-4 (± 1.8 L)',
          COOLANT_DAIHATSU,
          '± 5.5 L',
          'Elektrik (EPS)',
          'Tidak menggunakan fluida (EPS)',
          'Depan: Ventilated Disc, Belakang: Drum',
          'DOT 3 / DOT 4',
          '175 R14 8PR (Pick Up) / 165 R13 (Blind Van/MB)',
          'Dunlop / Bridgestone',
          'Depan: 35–40 PSI, Belakang: 45–55 PSI (sesuai muatan)',
          'NS40ZL / 34B19L (35Ah)',
          'GS Astra / Incoe',
          ICE_TRAKSI,
          '<div class="rek-item"><strong>Mesin:</strong> Daihatsu Genuine Oil 0W-20/5W-30, Shell Helix HX8 5W-30, Pertamina Fastron Techno 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Shell Spirax S4 G 75W-90 GL-4, Pertamina Rored EPA 75W-90</div><div class="rek-item"><strong>Aki (Battery):</strong> GS Astra NS40ZL, Amaron Hi-Life 42B20L</div><div class="rek-item"><strong>Coolant:</strong> Daihatsu/Toyota SLLC Pink, Aisin SLLC Pink</div>'
        ]
      );
      inserted++;
    }

    const totalDaihatsu = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'daihatsu'");
    const unverified = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'daihatsu' AND (kode_mesin ILIKE '%Belum terverifikasi%' OR tipe_transmisi ILIKE '%Belum terverifikasi%')");

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model Daihatsu baru, 10 data diperbaiki, ${delRes.rowCount} salah/duplikat dihapus.`);
    console.log(`📦 Total data DAIHATSU sekarang: ${totalDaihatsu.rows[0].cnt} | Belum terverifikasi: ${unverified.rows[0].cnt}`);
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
