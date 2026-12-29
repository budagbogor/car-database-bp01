'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_HONDA_ICE = 'Honda Long Life Antifreeze/Coolant Type 2 — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat & Borat)';
const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

const NEW_HONDA_MODELS = [
  {
    merek: 'HONDA',
    model: 'All New HR-V 1.5L NA (RV3 — S / E / SE)',
    tahun: '2022–sekarang',
    kategori: 'SUV Compact',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15ZF 1.5L 4-Silinder DOHC i-VTEC (121 PS / 145 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT (FWD)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.6 L (dengan filter)',
    oli_transmisi: 'Honda Genuine HCF-2 (± 3.5 L kuras / ± 6.5 L total)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 5.2 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + EPB)',
    minyak_rem: 'DOT 3 / DOT 4 (Honda Genuine)',
    ukuran_ban: '215/60 R17 (S/E) / 225/50 R18 (SE)',
    merek_ban_oem: 'Dunlop / Bridgestone',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS40ZL / 44B19L (38Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Gold 0W-20, Shell Helix Ultra 0W-20, Mobil 1 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2, Aisin CFEx</div><div class="rek-item"><strong>Aki (Battery):</strong> GS Astra NS40ZL, Amaron Hi-Life 42B20L</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'All New HR-V 1.5L Turbo RS (RV3)',
    tahun: '2022–2025',
    kategori: 'SUV Compact',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15C 1.5L 4-Silinder DOHC VTEC Turbo (177 PS / 240 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT + Paddle Shift (FWD)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.8 L (dengan filter)',
    oli_transmisi: 'Honda Genuine HCF-2 (± 3.7 L kuras / ± 6.8 L total)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 5.6 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + EPB)',
    minyak_rem: 'DOT 3 / DOT 4 (Honda Genuine)',
    ukuran_ban: '225/50 R18',
    merek_ban_oem: 'Dunlop SP Sport Maxx / Michelin',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS60L / 46B24L (45Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Turbo 0W-20, Mobil 1 0W-20, Shell Helix Ultra 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2</div><div class="rek-item"><strong>Aki (Battery):</strong> GS Astra NS60L, Amaron Hi-Life 55B24L</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'WR-V 1.5 CVT (E / RS)',
    tahun: '2022–sekarang',
    kategori: 'SUV Compact',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15ZF 1.5L 4-Silinder DOHC i-VTEC (121 PS / 145 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT (FWD)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.6 L (dengan filter)',
    oli_transmisi: 'Honda Genuine HCF-2 (± 3.5 L kuras)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 5.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD + VSA)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '215/60 R16 (E) / 215/55 R17 (RS)',
    merek_ban_oem: 'Bridgestone Turanza / Dunlop',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS40ZL / 38B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Gold 0W-20, Shell Helix Ultra 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2</div><div class="rek-item"><strong>Aki (Battery):</strong> GS Astra NS40ZL, Amaron Hi-Life 42B20L</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'All New CR-V 1.5L Turbo 7-Seater (Gen 6 / RS5)',
    tahun: '2023–sekarang',
    kategori: 'SUV 7-seat',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15C 1.5L 4-Silinder DOHC VTEC Turbo (190 PS / 240 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT + Paddle Shift (FWD)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.7 L (dengan filter)',
    oli_transmisi: 'Honda Genuine HCF-2 (± 4.3 L kuras)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 6.2 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + EPB)',
    minyak_rem: 'DOT 3 / DOT 4 (Honda Genuine)',
    ukuran_ban: '235/55 R19',
    merek_ban_oem: 'Michelin / Bridgestone',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: 'LN2 / 55D23L EFB (60Ah)',
    merek_aki_oem: 'GS Yuasa / Furukawa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Turbo 0W-20, Mobil 1 0W-20, Shell Helix Ultra 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2</div><div class="rek-item"><strong>Aki (Battery):</strong> GS Astra LN2/55D23L, Amaron PRO DIN 60</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'All New City Sedan (GN2)',
    tahun: '2021–sekarang',
    kategori: 'Sedan',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15ZF 1.5L 4-Silinder DOHC i-VTEC (121 PS / 145 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT + Paddle Shift (FWD)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.6 L (dengan filter)',
    oli_transmisi: 'Honda Genuine HCF-2 (± 3.5 L kuras)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 5.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD + VSA)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '185/55 R16',
    merek_ban_oem: 'Bridgestone Turanza / Dunlop',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS40ZL / 38B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Gold 0W-20, Shell Helix Ultra 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'City (GM6) 1.5L',
    tahun: '2014–2020',
    kategori: 'Sedan',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15Z1 1.5L 4-Silinder SOHC i-VTEC (120 PS / 145 Nm)',
    kapasitas_cc: '1497 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT / 5-speed Manual',
    viskositas_oli: '0W-20 / 5W-30 Full Synthetic',
    standar_oli: 'API SN / SP, ILSAC GF-5 / GF-6A',
    kapasitas_oli: '3.6 L (dengan filter)',
    oli_transmisi: 'CVT: Honda Genuine HCF-2 (± 3.5 L) / MT: Honda MTF (± 1.5 L)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 5.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '185/55 R16',
    merek_ban_oem: 'Bridgestone / Dunlop',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS40ZL / 34B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Panasonic',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Gold 0W-20, Shell Helix HX8 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'Civic Type R (FL5)',
    tahun: '2023–sekarang',
    kategori: 'Hot Hatch',
    bahan_bakar: 'Bensin',
    kode_mesin: 'K20C1 2.0L 4-Silinder DOHC VTEC Turbo (319 PS / 420 Nm)',
    kapasitas_cc: '1996 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '6-speed Manual + Rev-Match Control + Helical LSD (FWD)',
    viskositas_oli: '0W-20 Full Synthetic (Track: 0W-30 / 5W-30)',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '5.4 L (dengan filter)',
    oli_transmisi: 'Honda Genuine MTF-3 (± 2.2 L)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 6.8 L',
    tipe_power_steering: 'Elektrik (Dual-Pinion EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Brembo 4-Piston 350mm 2-Piece Disc, Belakang: 305mm Solid Disc',
    minyak_rem: 'DOT 4 (High Boiling Point)',
    ukuran_ban: '265/30 ZR19',
    merek_ban_oem: 'Michelin Pilot Sport 4S',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 33 PSI',
    tipe_aki: 'LN2 / DIN 60 (60Ah)',
    merek_aki_oem: 'GS Yuasa / Furukawa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 0W-20, Motul 8100 Eco-lite 0W-20 / 300V 5W-30 (Track)</div><div class="rek-item"><strong>Transmisi:</strong> Honda MTF-3, Amsoil Synchromesh MTF</div><div class="rek-item"><strong>Rem:</strong> Motul RBF 600 / RBF 660, ATE TYP 200</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'All New BR-V (Gen 2 / DG3 / N7X)',
    tahun: '2022–sekarang',
    kategori: 'SUV 7-seat',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15ZF 1.5L 4-Silinder DOHC i-VTEC (121 PS / 145 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT / 6-speed Manual (FWD)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.6 L (dengan filter)',
    oli_transmisi: 'CVT: Honda Genuine HCF-2 (± 3.5 L) / MT: Honda MTF (± 1.8 L)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 5.2 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD + VSA)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '215/60 R16 (S/E) / 215/55 R17 (Prestige/N7X)',
    merek_ban_oem: 'Bridgestone Turanza / Dunlop',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 33 PSI',
    tipe_aki: 'NS40ZL / 44B19L (38Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Gold 0W-20, Shell Helix Ultra 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'Accord 2.4 (Gen 8 / CP2)',
    tahun: '2008–2012',
    kategori: 'Sedan Premium',
    bahan_bakar: 'Bensin',
    kode_mesin: 'K24Z2 2.4L 4-Silinder DOHC i-VTEC (180 PS / 222 Nm)',
    kapasitas_cc: '2354 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '5-speed Automatic (Grade Logic Control)',
    viskositas_oli: '5W-30 / 0W-20 Full Synthetic',
    standar_oli: 'API SN / SP, ILSAC GF-5 / GF-6A',
    kapasitas_oli: '4.2 L (dengan filter)',
    oli_transmisi: 'Honda Genuine ATF DW-1 (± 2.5 L kuras / ± 6.5 L total)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 6.6 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'Honda Genuine Power Steering Fluid (PSF-S — WAJIB khusus Honda, jangan pakai ATF biasa)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + VSA)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '225/50 R17',
    merek_ban_oem: 'Michelin / Bridgestone',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 32 PSI',
    tipe_aki: '55D23L / 55B24L (60Ah)',
    merek_aki_oem: 'GS Astra / Panasonic',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 5W-30, Mobil 1 5W-30, Honda E-Pro Blue 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Honda ATF DW-1, Idemitsu ATF Type H-Plus</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'Accord 2.4 Earth Dreams (Gen 9 / CR2)',
    tahun: '2013–2018',
    kategori: 'Sedan Premium',
    bahan_bakar: 'Bensin',
    kode_mesin: 'K24W 2.4L 4-Silinder DOHC i-VTEC Earth Dreams (176 PS / 225 Nm)',
    kapasitas_cc: '2356 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '5-speed Automatic (Torque Converter + Paddle Shift)',
    viskositas_oli: '0W-20 / 5W-30 Full Synthetic',
    standar_oli: 'API SN / SP, ILSAC GF-5 / GF-6A',
    kapasitas_oli: '4.4 L (dengan filter)',
    oli_transmisi: 'Honda Genuine ATF DW-1 (± 2.8 L kuras / ± 6.8 L total)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 6.6 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + VSA)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '235/45 R18 / 225/50 R17',
    merek_ban_oem: 'Michelin Primacy / Bridgestone',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 32 PSI',
    tipe_aki: '55D23L / 80D23L (60Ah)',
    merek_aki_oem: 'GS Astra / Panasonic',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Gold 0W-20, Mobil 1 0W-20, Shell Helix Ultra 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Honda ATF DW-1, Idemitsu ATF Type H-Plus</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'Accord 1.5L VTEC Turbo (Gen 10 / CV1)',
    tahun: '2019–2023',
    kategori: 'Sedan Premium',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15BE 1.5L 4-Silinder DOHC VTEC Turbo (190 PS / 260 Nm)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT + Paddle Shift (FWD)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.5 L (dengan filter)',
    oli_transmisi: 'Honda Genuine HCF-2 (± 3.8 L kuras)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 6.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + EPB)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '235/45 R18',
    merek_ban_oem: 'Michelin Primacy 4',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: '55D23L / LN2 (60Ah)',
    merek_aki_oem: 'GS Yuasa / Panasonic',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Turbo 0W-20, Mobil 1 0W-20, Shell Helix Ultra 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'Jazz (GD3) 1.5 i-DSI / VTEC',
    tahun: '2004–2008',
    kategori: 'Hatchback',
    bahan_bakar: 'Bensin',
    kode_mesin: 'L15A1 1.5L i-DSI (87 PS, 8 Busi) / L15A4 1.5L VTEC (110 PS)',
    kapasitas_cc: '1497 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Honda Multi-Matic CVT (7-Speed Steermatic) / 5-speed Manual',
    viskositas_oli: '5W-30 / 10W-30 / 10W-40 Synthetic',
    standar_oli: 'API SM / SN / SP',
    kapasitas_oli: '3.6 L (dengan filter)',
    oli_transmisi: 'CVT: Honda Genuine CVTF (HMMF — BUKAN HCF-2!, ± 3.2 L) / MT: Honda MTF (± 1.5 L)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 4.5 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (i-DSI) / Disc (VTEC)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '175/65 R14 (i-DSI) / 185/55 R15 (VTEC)',
    merek_ban_oem: 'Dunlop / Bridgestone',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS40ZL / 34B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX7 10W-40 / HX8 5W-30, Honda E-Pro Blue 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> WAJIB Honda Genuine CVTF / HMMF (bukan HCF-2)</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'CR-V (Gen 2 / RD4-RD5) 2.0 / 2.4',
    tahun: '2002–2006',
    kategori: 'SUV',
    bahan_bakar: 'Bensin',
    kode_mesin: 'K20A4 2.0L DOHC i-VTEC (150 PS) / K24A1 2.4L DOHC i-VTEC (160 PS)',
    kapasitas_cc: '1998 cc / 2354 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '4-speed / 5-speed Automatic / 5-speed Manual',
    viskositas_oli: '5W-30 / 10W-40 Synthetic',
    standar_oli: 'API SN / SP',
    kapasitas_oli: '4.2 L (dengan filter)',
    oli_transmisi: 'AT: Honda Genuine ATF DW-1 (pengganti ATF-Z1, ± 3.0 L kuras) / MT: Honda MTF (± 1.9 L)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 6.2 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'Honda Genuine Power Steering Fluid (PSF-S — khusus Honda)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '205/70 R15 / 215/65 R16',
    merek_ban_oem: 'Bridgestone Dueler / Dunlop',
    tekanan_ban: 'Depan: 30 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS60L / 46B24L (45Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX8 5W-30 / HX7 10W-40, Mobil Super 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Honda ATF DW-1, Idemitsu ATF Type H-Plus</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'HONDA',
    model: 'Odyssey 2.4 Earth Dreams (Gen 5 / RC1)',
    tahun: '2014–2021',
    kategori: 'MPV Premium',
    bahan_bakar: 'Bensin',
    kode_mesin: 'K24W 2.4L 4-Silinder DOHC i-VTEC Earth Dreams (175 PS / 225 Nm)',
    kapasitas_cc: '2356 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Earth Dreams CVT + Paddle Shift (FWD)',
    viskositas_oli: '0W-20 / 5W-30 Full Synthetic',
    standar_oli: 'API SN / SP, ILSAC GF-5 / GF-6A',
    kapasitas_oli: '4.4 L (dengan filter)',
    oli_transmisi: 'Honda Genuine HCF-2 (± 4.0 L kuras)',
    tipe_coolant: COOLANT_HONDA_ICE,
    kapasitas_coolant: '± 6.8 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + VSA)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '215/55 R17',
    merek_ban_oem: 'Yokohama / Bridgestone',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI',
    tipe_aki: 'Q-85 / 80D23L EFB (ISS / Idling Stop)',
    merek_aki_oem: 'GS Yuasa / Panasonic EFB',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Honda E-Pro Gold 0W-20, Mobil 1 0W-20, Shell Helix Ultra 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Honda HCF-2, Idemitsu CVTF Type H2</div><div class="rek-item"><strong>Aki (Battery):</strong> GS Astra Q-85 ISS, Amaron Q-85 EFB</div><div class="rek-item"><strong>Coolant:</strong> Honda Type 2 Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Perbaiki City Type Z (6792)
    await client.query(
      `UPDATE kendaraan SET
         tahun = '1999–2002 (SX8)',
         kategori = 'Sedan',
         kode_mesin = 'D15B 1.5L 4-Silinder SOHC 16V VTEC (115 PS) / Hyper 16-Valve (105 PS)',
         kapasitas_cc = '1493 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed Automatic (Konvensional)',
         viskositas_oli = '10W-40 / 5W-30 Synthetic',
         standar_oli = 'API SN / SP',
         kapasitas_oli = '3.3 L (dengan filter)',
         oli_transmisi = 'MT: Honda MTF (± 1.8 L) / AT: Honda ATF DW-1 (pengganti ATF-Z1, ± 2.7 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 4.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'Honda Genuine Power Steering Fluid (PSF-S)',
         ukuran_ban = '185/60 R14',
         tipe_aki = 'NS40ZL / 34B19L (35Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6792`,
      [COOLANT_HONDA_ICE, ICE_TRAKSI]
    );

    // 2. Perbaiki Civic Hatchback (6794) -> Civic Hatchback Turbo (FK4)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Civic Hatchback Turbo (FK4)',
         tahun = '2017–2021',
         kategori = 'Hatchback',
         kode_mesin = 'L15B7 1.5L 4-Silinder DOHC VTEC Turbo (173 PS / 220 Nm)',
         kapasitas_cc = '1498 cc',
         tipe_transmisi = 'CVT',
         detail_transmisi = 'Earth Dreams CVT + Paddle Shift (FWD)',
         viskositas_oli = '0W-20 Full Synthetic',
         standar_oli = 'API SP / ILSAC GF-6A',
         kapasitas_oli = '3.5 L (dengan filter)',
         oli_transmisi = 'Honda Genuine HCF-2 (± 3.7 L kuras)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.6 L',
         tipe_power_steering = 'Elektrik (EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '215/50 R17',
         tipe_aki = 'NS60L / 46B24L (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6794`,
      [COOLANT_HONDA_ICE, ICE_TRAKSI]
    );

    // 3. Perbaiki WR-V (6200) -> WR-V 1.5 MT dengan mesin L15ZF DOHC yang tepat
    await client.query(
      `UPDATE kendaraan SET
         model = 'WR-V 1.5 MT',
         tahun = '2022–sekarang',
         kode_mesin = 'L15ZF 1.5L 4-Silinder DOHC i-VTEC (121 PS / 145 Nm)',
         kapasitas_cc = '1498 cc',
         detail_transmisi = '6-speed Manual (FWD)',
         updated_at = NOW()
       WHERE id = 6200`
    );

    // 4. Perbaiki Honda e:N1 (6800) spesifikasi riil BEV
    await client.query(
      `UPDATE kendaraan SET
         kode_mesin = 'PMSM Motor Listrik 150 kW (204 PS / 310 Nm) — e:N Architecture F (FWD)',
         kapasitas_cc = 'N/A (Motor Listrik)',
         tipe_transmisi = 'AT',
         detail_transmisi = 'Single-Speed Reduction Gear (EV)',
         oli_transmisi = 'Honda EV Reduction Gear Oil (ATF DW-1 / EV Spec, ± 1.2 L)',
         baterai_traksi = 'Lithium-ion (NMC) 68.8 kWh — Platform e:N Architecture F, Pendingin Cairan',
         updated_at = NOW()
       WHERE id = 6800`
    );

    // 5. Perbaiki Prelude (6798) agar bebas "Belum terverifikasi"
    await client.query(
      `UPDATE kendaraan SET
         model = 'Prelude (Gen 5 / BB6)',
         tahun = '1997–2001',
         kategori = 'Coupe',
         kode_mesin = 'H22A 2.2L 4-Silinder DOHC VTEC (200 PS / 212 Nm)',
         kapasitas_cc = '2156 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed SportShift AT',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         standar_oli = 'API SN / SP',
         kapasitas_oli = '4.8 L (dengan filter)',
         oli_transmisi = 'MT: Honda MTF (± 1.9 L) / AT: Honda ATF DW-1 (± 2.8 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 6.0 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'Honda Genuine Power Steering Fluid (PSF-S)',
         ukuran_ban = '205/50 R16',
         tipe_aki = '55D23L (60Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6798`,
      [COOLANT_HONDA_ICE, ICE_TRAKSI]
    );

    // 6. Hapus duplikat Civic Type R (6796 — identik dengan 6530 Civic Type R 2.0 MT FK8)
    await client.query('DELETE FROM kendaraan WHERE id = 6796');

    // 7. Insert 14 model/generasi Honda yang belum ada
    let inserted = 0;
    for (const v of NEW_HONDA_MODELS) {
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

    const totalHonda = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'honda'");
    const unverified = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'honda' AND kode_mesin ILIKE '%Belum terverifikasi%'");

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model/generasi Honda baru, 5 data diperbaiki, 1 duplikat dihapus.`);
    console.log(`📦 Total data HONDA sekarang: ${totalHonda.rows[0].cnt} | Belum terverifikasi: ${unverified.rows[0].cnt}`);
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
