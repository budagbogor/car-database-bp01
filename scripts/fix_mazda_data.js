'use strict';
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

applyFixes([
  // BT-50: pickup DIESEL (sebelumnya tertulis Bensin & kategori Hatchback/Sedan)
  { id: 6591, ids: [6590], bahan_bakar: 'Diesel', kategori: 'Pickup', kode_mesin: 'P4AT 2.2L 4-Silinder Turbo Diesel Common Rail (Duratorq)', kapasitas_cc: '2198 cc' },
  { id: 6593, ids: [6592], bahan_bakar: 'Diesel', kategori: 'Pickup', kode_mesin: 'P5AT 3.2L 5-Silinder Turbo Diesel Common Rail (Duratorq)', kapasitas_cc: '3198 cc' },
  { id: 6589, ids: [6588], bahan_bakar: 'Diesel', kategori: 'Pickup', kode_mesin: 'WLAT 2.5L 4-Silinder Turbo Diesel', kapasitas_cc: '2499 cc' },

  // CX-9 / CX-8 / CX-3: kategori & tahun salah
  { id: 6587, tahun: '2018–2023', kategori: 'SUV Premium 7-seat' },
  { id: 6586, kategori: 'SUV Premium 7-seat' },
  { id: 6585, kategori: 'SUV 7-seat' },
  { id: 6581, ids: [6582], kategori: 'SUV Compact' },

  // CX-60: mesin 3.3 inline-6 adalah DIESEL e-Skyactiv D (bukan "G"); PHEV tanpa kode mesin karangan
  { id: 6427, kode_mesin: 'e-Skyactiv D 3.3L Inline-6 Turbo Diesel + Mild Hybrid 48V', kapasitas_cc: '3283 cc' },
  { id: 6359, kode_mesin: 'e-Skyactiv PHEV 2.5L 4-Silinder Skyactiv-G (Atkinson) + Motor Listrik' },

  // Mazda2 Skyactiv: kode mesin P5-VPS 1.5L (bukan PE-VPS 2.0), tahun tidak boleh terbalik
  { id: 6575, ids: [6574], tahun: '2015–2022', kode_mesin: 'P5-VPS SkyActiv-G 1.5L 4-Silinder DOHC', kapasitas_cc: '1496 cc' },

  // Mazda5: tidak pernah memakai Skyactiv; LF-VE 2.0L MZR
  { id: 6594, tahun: '2013–2015', kode_mesin: 'LF-VE 2.0L MZR 4-Silinder DOHC', kapasitas_cc: '1999 cc' },

  // RX-7 (FD3S) & RX-8 — mesin rotary, bukan Skyactiv / CVT
  { id: 6961, ids: [6962], tahun: '1992–2002 (FD3S)', bahan_bakar: 'Bensin', kode_mesin: '13B-REW 1.3L Twin-Rotor Sequential Twin-Turbo',
    kapasitas_cc: '1308 cc (2 × 654 cc)', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed, RWD',
    viskositas_oli: 'SAE 10W-40 / 15W-50 (mesin rotary)', kapasitas_oli: U },
  { id: 6963, tahun: '2003–2012', bahan_bakar: 'Bensin', kode_mesin: '13B-MSP Renesis 1.3L Twin-Rotor (naturally aspirated)',
    kapasitas_cc: '1308 cc (2 × 654 cc)', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 6-Speed / Automatic 6-Speed, RWD',
    viskositas_oli: 'SAE 5W-30 / 0W-30 (mesin rotary)', kapasitas_oli: U },
]);
