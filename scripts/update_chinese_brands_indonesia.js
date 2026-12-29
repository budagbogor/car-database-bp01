'use strict';
require('dotenv').config();
const pool = require('../db');

const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

const NEW_CHINESE_MODELS = [
  {
    merek: 'GEELY',
    model: 'Zeekr X',
    tahun: '2024–sekarang',
    kategori: 'SUV Compact',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM RWD 200 kW (272 PS) / Dual Motor AWD 315 kW (428 PS / 543 Nm) — Platform SEA',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear (RWD / AWD EV)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Geely/SEA EV Reduction Gear Oil (Castrol ON / OEM Spec, ± 1.2 L)',
    tipe_coolant: 'Geely / SEA Platform Low-Conductivity EV Coolant (OAT — Pink/Merah, Sirkuit Baterai HV & eDrive)',
    kapasitas_coolant: '± 9.5 – 11.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative Braking',
    minyak_rem: 'DOT 4 (Low Viscosity)',
    ukuran_ban: '235/50 R19 / 245/45 R20',
    merek_ban_oem: 'Continental EcoContact 6 / Michelin',
    tekanan_ban: 'Depan: 38 PSI, Belakang: 38 PSI',
    tipe_aki: 'LN2 / DIN 55 AGM (12V Auxiliary)',
    merek_aki_oem: 'Varta / Camel',
    baterai_traksi: 'Lithium-ion (NMC CATL) 66.0 kWh — Platform SEA 400V, DC Fast Charge 150 kW, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Geely/Zeekr Genuine EV Low-Conductivity Coolant</div>'
  },
  {
    merek: 'WULING',
    model: 'Mitra EV (Minibus / Blind Van)',
    tahun: '2025–sekarang',
    kategori: 'Minibus',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM 75 kW (102 PS / 180 Nm) — Commercial EV Platform',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear (EV, Regenerative Braking)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Wuling EV Reduction Gear Oil (± 1.1 L)',
    tipe_coolant: 'Wuling EV OAT Coolant (Merah/Pink, Low-Conductivity) — Sirkuit Motor, Inverter & MAGIC Battery',
    kapasitas_coolant: '± 6.5 – 8.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Disc/Drum + Regenerative',
    minyak_rem: 'DOT 4',
    ukuran_ban: '195/70 R15 C',
    merek_ban_oem: 'Giti / Linglong Commercial',
    tekanan_ban: 'Depan: 42 PSI, Belakang: 50 PSI',
    tipe_aki: 'LN1 / DIN 45 (12V Auxiliary)',
    merek_aki_oem: 'Camel',
    baterai_traksi: 'LFP (Wuling MAGIC Battery) 41.9 kWh (300 km) / 56.2 kWh (400 km) — IP67, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> Prestone DOT 4, STP DOT 4</div><div class="rek-item"><strong>Coolant:</strong> Wuling Genuine EV OAT Coolant</div>'
  },
  {
    merek: 'NETA',
    model: 'NETA V (Gen 1)',
    tahun: '2023–2024',
    kategori: 'SUV Compact',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM 70 kW (95 PS / 150 Nm) — FWD',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear (EV, One-Pedal Mode)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'EV Reduction Gear Oil (ATF/GL-4 EV Spec, ± 0.9 L)',
    tipe_coolant: 'EV Low-Conductivity OAT Coolant — HEPT 3.0 Thermal Management',
    kapasitas_coolant: '± 5.5 – 6.5 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc + Regenerative',
    minyak_rem: 'DOT 4',
    ukuran_ban: '185/55 R16',
    merek_ban_oem: 'Giti / Maxxis',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI',
    tipe_aki: 'LN1 / DIN 45 (12V Auxiliary)',
    merek_aki_oem: 'Camel',
    baterai_traksi: 'LFP (CATL) 40.7 kWh (384 km NEDC / 401 km CLTC) — HEPT 3.0 Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> Prestone DOT 4, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Genuine EV Low-Conductivity OAT Coolant</div>'
  }
];

// Update semua 14 data "Belum terverifikasi" + 29 data EV generik
const UPDATES_BY_ID = {
  // ── CHERY (12 unverified — 7130 dihapus) ──────────────────────────────────
  7112: { tahun: '2024–sekarang', kode_mesin: 'PMSM RWD 135 kW (184 PS) / Dual Motor iWD 205 kW (279 PS / 385 Nm)', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (RWD / iWD EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Chery EV Reduction Gear Oil (± 1.2 L)' },
  7113: { tahun: '2025–sekarang', kode_mesin: 'PMSM FWD 155 kW (211 PS / 288 Nm) — Jaecoo J5 EV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Chery/Jaecoo EV Reduction Gear Oil (± 1.2 L)' },
  7114: { tahun: '2025–sekarang', kode_mesin: 'ACTECO 1.5L TDGI Turbo (143 PS) + Motor Listrik 150 kW (SHS Super Hybrid PHEV)', kapasitas_cc: '1499 cc', tipe_transmisi: 'AT', detail_transmisi: 'Dedicated Hybrid Transmission (1DHT150)', viskositas_oli: '0W-20 Full Synthetic', standar_oli: 'API SP / ACEA C5', kapasitas_oli: '4.3 L', oli_transmisi: 'Chery/Jaecoo Genuine DHT Hybrid Fluid (± 3.5 L)' },
  7115: { tahun: '2025–sekarang', kode_mesin: 'ACTECO 1.5L TDGI Turbo + Dual/Tri Motor AWD (SHS Super Hybrid PHEV — 530+ PS)', kapasitas_cc: '1499 cc', tipe_transmisi: 'AT', detail_transmisi: '3-speed Dedicated Hybrid Transmission (3DHT165 AWD)', viskositas_oli: '0W-20 Full Synthetic', standar_oli: 'API SP / ACEA C5', kapasitas_oli: '4.5 L', oli_transmisi: 'Chery/Jaecoo Genuine 3DHT Fluid (± 4.2 L)' },
  7111: { tahun: '2025–sekarang', kode_mesin: 'ACTECO 1.5L TDGI Turbo + Tri-Motor AWD (CSH Super Hybrid PHEV — 530+ PS)', kapasitas_cc: '1499 cc', tipe_transmisi: 'AT', detail_transmisi: '3-speed Dedicated Hybrid Transmission (3DHT AWD)', viskositas_oli: '0W-20 Full Synthetic', standar_oli: 'API SP / ACEA C5', kapasitas_oli: '4.5 L', oli_transmisi: 'Chery Genuine 3DHT Fluid (± 4.2 L)' },
  7107: { tahun: '2025–sekarang', kode_mesin: 'SQRE4G15C 1.5L 4-Silinder DOHC NA (116 PS / 138 Nm) / 1.5T (Sport)', kapasitas_cc: '1498 cc', tipe_transmisi: 'CVT', detail_transmisi: 'CVT (Simulasi 9-Speed) / 6-DCT (Sport, FWD)', viskositas_oli: '5W-30 / 0W-20 Full Synthetic', standar_oli: 'API SP / ILSAC GF-6A', kapasitas_oli: '4.0 L', oli_transmisi: 'Chery CVT25 Fluid (Shell Spirax S5 CVT X Spec)' },
  7108: { tahun: '2022–sekarang', kode_mesin: 'SQRE4G15C 1.5L NA (116 PS) / SQRE4T15C 1.5L Turbo (147 PS)', kapasitas_cc: '1498 cc', tipe_transmisi: 'CVT', detail_transmisi: 'CVT (Simulasi 9-Speed, FWD)', viskositas_oli: '5W-30 / 0W-20 Full Synthetic', standar_oli: 'API SP / ILSAC GF-6A', kapasitas_oli: '4.3 L', oli_transmisi: 'Chery CVT25 Fluid (± 6.5 L total)' },
  7116: { tahun: '2024–sekarang', kode_mesin: 'PMSM 30–55 kW — City EV Compact (Chery QQ Ice Cream / eQ1 / QQ3 EV)', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 0.8 L)' },
  7118: { tahun: '2007–2013', kode_mesin: 'SQR473F 1.3L 4-Silinder DOHC 16V (83 PS / 114 Nm)', kapasitas_cc: '1297 cc', tipe_transmisi: 'Manual', detail_transmisi: '5-speed Manual (FWD)', viskositas_oli: '10W-40 / 5W-30', standar_oli: 'API SL / SN', kapasitas_oli: '3.5 L', oli_transmisi: 'Manual: SAE 75W-90 GL-4 (± 2.0 L)' },
  7119: { tahun: '2008–2014', kode_mesin: 'SQR481F 1.6L 4-Silinder DOHC 16V (119 PS / 147 Nm)', kapasitas_cc: '1597 cc', tipe_transmisi: 'Manual', detail_transmisi: '5-speed Manual / CVT (FWD)', viskositas_oli: '5W-30 / 10W-40', standar_oli: 'API SN', kapasitas_oli: '4.0 L', oli_transmisi: 'Manual: SAE 75W-90 GL-4 (± 2.2 L)' },
  7120: { tahun: '2006–2012', kode_mesin: 'SQR481F 1.6L / SQR484F 2.0L DOHC 16V (119–139 PS)', kapasitas_cc: '1597 / 1971 cc', tipe_transmisi: 'Manual', detail_transmisi: '5-speed Manual / 4-speed AT (FWD)', viskositas_oli: '10W-40 / 5W-30', standar_oli: 'API SL / SN', kapasitas_oli: '4.2 L', oli_transmisi: 'MT: 75W-90 GL-4 / AT: Dexron III' },
  7123: { tahun: '2007–2011', kode_mesin: 'SQR472F 1.1L / SQR473F 1.3L DOHC 16V (68–83 PS)', kapasitas_cc: '1083 / 1297 cc', tipe_transmisi: 'Manual', detail_transmisi: '5-speed Manual (FWD)', viskositas_oli: '10W-40 / 5W-30', standar_oli: 'API SL / SN', kapasitas_oli: '3.2 L', oli_transmisi: 'Manual: SAE 75W-90 GL-4 (± 1.8 L)' },

  // ── DFSK (1 unverified — 7147 dihapus, + 6 EV generik) ────────────────────
  7134: { tahun: '2024–sekarang', kode_mesin: 'F31A 1.5L Atkinson (110 PS) + Motor Listrik 130 kW (DE-i Super Hybrid PHEV)', kapasitas_cc: '1498 cc', tipe_transmisi: 'CVT', detail_transmisi: 'E-CVT Dedicated Hybrid Transmission (FWD)', viskositas_oli: '0W-20 Full Synthetic', standar_oli: 'API SP / ILSAC GF-6A', kapasitas_oli: '3.8 L', oli_transmisi: 'DFSK E-CVT Hybrid Fluid (± 3.0 L)' },
  7135: { tahun: '2023–sekarang', kode_mesin: 'PMSM 25 kW (Type B, 34 PS) / 30 kW (Type L, 41 PS / 100 Nm) — RWD', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 0.7 L)' },
  7136: { tahun: '2024–sekarang', kode_mesin: 'PMSM 120 kW (163 PS / 300 Nm) — FWD', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.0 L)' },
  7137: { tahun: '2024–sekarang', kode_mesin: 'PMSM RWD 200 kW / Dual Motor AWD 330 kW (449 PS)', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV / EREV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.2 L)' },
  7138: { tahun: '2023–sekarang', kode_mesin: 'PMSM 25–30 kW (34–41 PS / 100 Nm) — City EV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 0.7 L)' },
  7140: { tahun: '2021–sekarang', kode_mesin: 'PMSM 60 kW (82 PS / 200 Nm) — Commercial EV Blind Van / Minibus', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.0 L)' },
  7133: { tahun: '2021–2024', kode_mesin: 'PMSM 120 kW (163 PS / 300 Nm) — Basis Seres 3', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.0 L)' },

  // ── ALETRA (3 EV generik) ─────────────────────────────────────────────────
  7657: { tahun: '2024–sekarang', kode_mesin: 'PMSM FWD 120 kW (161 HP / 240 Nm) — Short Range 50.4 kWh', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.1 L)' },
  7658: { tahun: '2024–sekarang', kode_mesin: 'PMSM FWD 120 kW (161 HP / 240 Nm) — Long Range 64.7 kWh', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.1 L)' },
  7659: { tahun: '2024–sekarang', kode_mesin: 'PMSM FWD 120 kW (161 HP / 240 Nm) — 8-Seater MPV EV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.1 L)' },

  // ── BYD / DENZA (2 EV generik) ────────────────────────────────────────────
  7089: { tahun: '2025–sekarang', kode_mesin: 'PMSM FWD 55 kW (75 PS / 135 Nm) — e-Platform 3.0 (BYD Seagull / Atto 1)', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'BYD EV Reduction Gear Oil (± 0.9 L)' },
  7096: { tahun: '2025–sekarang', kode_mesin: 'PMSM FWD 230 kW (313 PS / 360 Nm) — e-Platform 3.0 Luxury MPV EV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'BYD/Denza EV Reduction Gear Oil (± 1.3 L)' },

  // ── GEELY / ZEEKR (4 EV generik) ──────────────────────────────────────────
  7571: { tahun: '2025–sekarang', kode_mesin: 'PMSM FWD 160 kW (218 PS / 320 Nm) — Platform GEA (11-in-1 Intelligent Electric Drive)', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Geely EV Reduction Gear Oil (± 1.1 L)' },
  7572: { tahun: '2025–sekarang', kode_mesin: 'PMSM RWD 58 kW (79 PS) / 85 kW (116 PS / 150 Nm) — Platform GEA', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Geely EV Reduction Gear Oil (± 0.9 L)' },
  7574: { tahun: '2024–sekarang', kode_mesin: 'Dual PMSM AWD 450 kW (612 PS / 693 Nm) — Platform SEA Luxury MPV EV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear AWD (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Geely/Zeekr EV Drive Unit Oil (± 1.5 L)' },
  7573: { tahun: '2025–sekarang', kode_mesin: 'PMSM RWD 310 kW (421 PS) / Dual Motor AWD 475 kW (646 PS) — Platform SEA 800V', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Geely/Zeekr EV Drive Unit Oil (± 1.4 L)' },

  // ── GWM (2 EV generik) ────────────────────────────────────────────────────
  7599: { tahun: '2024–sekarang', kode_mesin: 'PMSM FWD 105 kW (143 PS / 210 Nm) — GWM Lemon E Platform', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'GWM EV Reduction Gear Oil (± 1.0 L)' },
  7600: { tahun: '2025–sekarang', kode_mesin: 'PMSM FWD 126–150 kW (171–204 PS) — GWM Lemon E Platform', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'GWM EV Reduction Gear Oil (± 1.1 L)' },

  // ── CHANGAN (4 EV generik) ────────────────────────────────────────────────
  7629: { tahun: '2025–sekarang', kode_mesin: 'PMSM RWD 175 kW (238 PS / 320 Nm) — Platform EPA1', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Changan EV Reduction Gear Oil (± 1.1 L)' },
  7630: { tahun: '2025–sekarang', kode_mesin: 'PMSM RWD 160–190 kW (218–258 PS / 320 Nm) — Platform EPA1', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Changan EV Reduction Gear Oil (± 1.1 L)' },
  7631: { tahun: '2024–sekarang', kode_mesin: 'PMSM FWD 30–35 kW (41–48 PS / 83 Nm) — Micro City EV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 0.7 L)' },
  7628: { tahun: '2025–sekarang', kode_mesin: 'PMSM FWD 158 kW (215 PS / 330 Nm) — Changan Nevo Platform', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.1 L)' },

  // ── HONGQI (4 EV generik) ─────────────────────────────────────────────────
  7642: { tahun: '2024–sekarang', kode_mesin: 'Dual PMSM AWD 320–405 kW (435–551 PS / 750 Nm) — Full-Size Luxury SUV EV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear AWD (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Hongqi EV Drive Unit Oil (± 1.5 L)' },
  7643: { tahun: '2024–sekarang', kode_mesin: 'PMSM FWD 100–140 kW (136–190 PS / 260 Nm) — Executive Sedan EV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Hongqi EV Reduction Gear Oil (± 1.1 L)' },
  7644: { tahun: '2024–sekarang', kode_mesin: 'PMSM RWD 253 kW / Dual Motor AWD 455 kW (619 PS) — Platform FMSs 800V', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Hongqi EV Drive Unit Oil (± 1.3 L)' },
  7645: { tahun: '2024–sekarang', kode_mesin: 'PMSM RWD 253 kW / Dual Motor AWD 455 kW (619 PS) — SUV EV 800V', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Hongqi EV Drive Unit Oil (± 1.3 L)' },

  // ── ICAR (3 EV generik) & BAIC (1 EV generik) ─────────────────────────────
  7634: { tahun: '2025–sekarang', kode_mesin: 'PMSM RWD 100 kW (136 PS / 180 Nm) — iCAR V23 RWD', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (RWD EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Chery/iCAR EV Reduction Gear Oil (± 1.1 L)' },
  7635: { tahun: '2025–sekarang', kode_mesin: 'PMSM RWD 100 kW (136 PS / 180 Nm) — iCAR V23 RWD', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (RWD EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Chery/iCAR EV Reduction Gear Oil (± 1.1 L)' },
  7636: { tahun: '2025–sekarang', kode_mesin: 'Dual PMSM iWD 155 kW (211 PS / 292 Nm) — iCAR V23 AWD', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear AWD (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'Chery/iCAR EV Reduction Gear Oil (± 1.2 L)' },
  7617: { tahun: '2025–sekarang', kode_mesin: 'PMSM 120–150 kW (163–204 PS) — BAIC Electric SUV', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear (EV)', viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)', oli_transmisi: 'EV Reduction Gear Oil (± 1.1 L)' }
};

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Hapus 2 baris placeholder "Model Legacy / Klasik" (CHERY 7130 & DFSK 7147)
    const del = await client.query('DELETE FROM kendaraan WHERE id IN (7130, 7147) RETURNING id, merek, model');
    console.log(`Dihapus ${del.rowCount} baris placeholder Legacy/Klasik.`);

    // 2. Update 42 baris (13 unverified + 29 EV generik)
    let updated = 0;
    for (const [idStr, s] of Object.entries(UPDATES_BY_ID)) {
      const id = parseInt(idStr, 10);
      const res = await client.query(
        `UPDATE kendaraan SET
           tahun = $1,
           kode_mesin = $2,
           kapasitas_cc = $3,
           tipe_transmisi = $4,
           detail_transmisi = $5,
           viskositas_oli = $6,
           standar_oli = $7,
           kapasitas_oli = $8,
           oli_transmisi = $9,
           updated_at = NOW()
         WHERE id = $10`,
        [
          s.tahun, s.kode_mesin, s.kapasitas_cc, s.tipe_transmisi,
          s.detail_transmisi, s.viskositas_oli, s.standar_oli,
          s.kapasitas_oli, s.oli_transmisi, id
        ]
      );
      if (res.rowCount > 0) updated++;
    }

    // 3. Insert 3 model China baru (Zeekr X, Wuling Mitra EV, NETA V Gen 1)
    let inserted = 0;
    for (const v of NEW_CHINESE_MODELS) {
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

    const stats = await client.query(`
      SELECT
        COUNT(*)::int AS total_chinese,
        COUNT(*) FILTER (WHERE kode_mesin ILIKE '%Belum terverifikasi%' OR tipe_transmisi ILIKE '%Belum terverifikasi%')::int AS unverified,
        COUNT(*) FILTER (WHERE kode_mesin ILIKE '%Torsi & tenaga sesuai varian%')::int AS generic_ev
      FROM kendaraan
      WHERE merek ~* '^(aion|aletra|baic|byd|changan|chery|dfsk|geely|gwm|hongqi|honri|icar|jetour|leapmotor|lepas|maxus|mg|neta|wuling|xpeng)$'
    `);

    const grandTotal = await client.query('SELECT COUNT(*)::int AS total, COUNT(DISTINCT merek)::int AS brands FROM kendaraan');

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model baru, ${updated} data diperbaiki/di-upgrade, ${del.rowCount} placeholder dihapus.`);
    console.table(stats.rows);
    console.log(`🌍 GRAND TOTAL DATABASE SEKARANG: ${grandTotal.rows[0].total} kendaraan di ${grandTotal.rows[0].brands} merek!`);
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
