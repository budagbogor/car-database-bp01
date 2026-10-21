'use strict';
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;
const MT = 'Gear oil API GL-4 SAE 75W-90 (MT)';

applyFixes([
  // 1TR-FE adalah mesin BENSIN 2.0L (bukan diesel)
  { id: 6677, ids: [6692], bahan_bakar: 'Bensin', kode_mesin: '1TR-FE 2.0L 4-Silinder DOHC Dual VVT-i', kapasitas_cc: '1998 cc' },

  // Kijang Kapsul diesel (2L-II 2.4L, manual) — bukan "common rail AT 6/8-speed 2477 cc"
  { id: 6741, ids: [6743, 6745, 6748, 6750], tahun: '1997–2004 (Kijang Kapsul)', bahan_bakar: 'Diesel',
    kode_mesin: '2L-II 2.4L 4-Silinder SOHC Diesel', kapasitas_cc: '2446 cc', tipe_transmisi: 'Manual',
    detail_transmisi: 'Manual 5-Speed, RWD', oli_transmisi: MT, kapasitas_oli: U },

  // Innova Diesel generasi pertama (2004–2015): 2KD-FTV 2.5L
  { id: 6734, tahun: '2004–2015', bahan_bakar: 'Diesel', kode_mesin: '2KD-FTV 2.5L 4-Silinder Turbo Diesel D-4D', kapasitas_cc: '2494 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed / Automatic 4-Speed (RWD)', kapasitas_oli: U },

  // Innova Zenix hybrid memakai M20A-FXS (bukan 2ZR-FXE)
  { id: 6139, kode_mesin: 'M20A-FKS 2.0L (bensin) / M20A-FXS 2.0L Atkinson + Motor Listrik (hybrid)', kapasitas_cc: '1987 cc', tipe_transmisi: 'CVT', detail_transmisi: 'Direct Shift CVT (bensin) / E-CVT (hybrid)' },

  // Corolla Altis
  { id: 6149, kode_mesin: '1ZZ-FE 1.8L / 3ZZ-FE 1.6L 4-Silinder DOHC VVT-i', kapasitas_cc: '1794 cc / 1598 cc' },
  { id: 6759, tahun: '2019–sekarang (E210)', kode_mesin: '2ZR-FXE 1.8L Atkinson + Motor Listrik (Toyota Hybrid System)', kapasitas_cc: '1798 cc',
    tipe_transmisi: 'CVT', detail_transmisi: 'E-CVT (Power Split Device)', kapasitas_oli: U },

  // HiAce: van, bukan hatchback/sedan; Hi Ace generik
  { id: 6671, ids: [6670, 6695], kategori: 'Van / Commercial' },
  { id: 6755, kode_mesin: '2KD-FTV 2.5L 4-Silinder Turbo Diesel D-4D', kapasitas_cc: '2494 cc', tipe_transmisi: 'Manual',
    detail_transmisi: 'Manual 5-Speed', kapasitas_oli: U },

  // Land Cruiser: tidak ada varian "Diesel LX 470/570"; LX 570 = 3UR-FE V8 bensin 5.7L
  { id: 6722, ids: [6723, 6724], kode_mesin: U, kapasitas_cc: U, detail_transmisi: U, kapasitas_oli: U },
  { id: 6726, tahun: '2008–2021 (J200)', kode_mesin: '3UR-FE 5.7L V8 DOHC 32V Dual VVT-i', kapasitas_cc: '5663 cc',
    tipe_transmisi: 'AT', detail_transmisi: 'Automatic 6-Speed, Full-Time 4WD', kapasitas_oli: U },

  // Hilux Rangga EV
  { id: 6765, tahun: '2025–sekarang' },
]);
