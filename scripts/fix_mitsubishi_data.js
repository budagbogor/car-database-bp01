'use strict';
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;
const MT = 'Gear oil API GL-4 SAE 75W-90 (MT)';

const evo = (id, tahun, kode, cc, trans, detail, oliT) => ({
  id, tahun, bahan_bakar: 'Bensin', kode_mesin: kode, kapasitas_cc: cc, tipe_transmisi: trans,
  detail_transmisi: detail, oli_transmisi: oliT, viskositas_oli: 'SAE 5W-30 / 5W-40 Full Synthetic', kapasitas_oli: U,
});
const T4G63 = '4G63T 2.0L 4-Silinder Turbo DOHC 16V (4WD)';

applyFixes([
  // Lancer Evolution — semua 4WD turbo, bukan CVT / 4A91
  evo(6810, '1992–1994 (Evo I)',   T4G63, '1997 cc', 'Manual', 'Manual 5-Speed, AWD', MT),
  evo(6811, '1994–1995 (Evo II)',  T4G63, '1997 cc', 'Manual', 'Manual 5-Speed, AWD', MT),
  evo(6812, '1995–1996 (Evo III)', T4G63, '1997 cc', 'Manual', 'Manual 5-Speed, AWD', MT),
  evo(6813, '1996–1998 (Evo IV)',  T4G63, '1997 cc', 'Manual', 'Manual 5-Speed, AWD (AYC)', MT),
  evo(6814, '1998–1999 (Evo V)',   T4G63, '1997 cc', 'Manual', 'Manual 5-Speed, AWD (AYC)', MT),
  evo(6815, '1999–2001 (Evo VI)',  T4G63, '1997 cc', 'Manual', 'Manual 5-Speed, AWD (AYC)', MT),
  evo(6816, '2001–2003 (Evo VII)', T4G63, '1997 cc', 'Manual', 'Manual 5-Speed (GSR) / Automatic 5-Speed (GT-A), AWD (Super AYC)', MT),
  evo(6817, '2003–2005 (Evo VIII)', T4G63, '1997 cc', 'Manual', 'Manual 5-Speed (6-Speed pada MR), AWD (Super AYC)', MT),
  evo(6818, '2005–2007 (Evo IX)', '4G63T 2.0L 4-Silinder Turbo MIVEC DOHC 16V (4WD)', '1997 cc', 'Manual', 'Manual 6-Speed, AWD (Super AYC)', MT),
  evo(6819, '2007–2015 (Evo X)',  '4B11T 2.0L 4-Silinder Turbo MIVEC DOHC 16V (4WD)', '1998 cc', 'Dual Clutch (DCT)',
      'Manual 5-Speed / TC-SST 6-Speed Twin-Clutch, AWD (S-AWC)', 'Mitsubishi Diaqueen SSTF-I (TC-SST) / Gear oil GL-4 (MT)'),

  // Xpander Cross: 4A91 1.5L (bukan 4B11 / 2.0L)
  { id: 6825, tahun: '2019–sekarang', bahan_bakar: 'Bensin', kode_mesin: '4A91 1.5L 4-Silinder MIVEC DOHC 16V', kapasitas_cc: '1499 cc',
    tipe_transmisi: 'AT', detail_transmisi: 'Automatic 4-Speed (Xpander Cross)', kapasitas_oli: U },

  // Colt T120SS = pickup bensin 1.5L (bukan diesel, bukan AT)
  { id: 6829, ids: [6830], bahan_bakar: 'Bensin', kode_mesin: '4G15 1.5L 4-Silinder SOHC (bensin)', kapasitas_cc: '1468 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed, RWD', oli_transmisi: MT, kapasitas_oli: U },

  // L300 / Delica Diesel: 4D56 2.5L manual
  { id: 6828, bahan_bakar: 'Diesel', kode_mesin: '4D56 2.5L 4-Silinder Turbo Diesel', kapasitas_cc: '2477 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed, RWD', oli_transmisi: MT, kapasitas_oli: U },
  { id: 6831, bahan_bakar: 'Diesel', kode_mesin: '4D56 2.5L 4-Silinder Turbo Diesel', kapasitas_cc: '2477 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed', oli_transmisi: MT, kapasitas_oli: U },

  // Truk Canter/Colt Diesel: manual, bukan AT 6/8-speed; 2477 cc salah untuk 3.9L
  { id: 6826, kode_mesin: U, kapasitas_cc: '3908 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed', kapasitas_oli: U },
  { id: 6827, kode_mesin: '4D34 3.9L 4-Silinder Diesel (seri FE pra-Euro 4)', kapasitas_cc: '3908 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-Speed', kapasitas_oli: U },
  { id: 6832, kode_mesin: U, kapasitas_cc: U, tipe_transmisi: 'Manual', detail_transmisi: 'Manual', kapasitas_oli: U },

  // Destinator: bensin 1.5 Turbo, bukan diesel
  { id: 6376, bahan_bakar: 'Bensin', kode_mesin: '4B40 1.5L 4-Silinder MIVEC Turbo' },
  { id: 6608, kategori: 'SUV Premium 7-seat' },

  // Outlander PHEV = hybrid, 4B12 2.4L, transmisi reduksi tunggal
  { id: 6605, bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)', kode_mesin: '4B12 2.4L MIVEC + Motor Listrik Depan & Belakang (Twin Motor 4WD PHEV)',
    kapasitas_cc: '2360 cc', tipe_transmisi: 'Single-Speed Reduction Gear (PHEV)', kapasitas_oli: U },

  // Outlander Sport (2012–2019): 4B11 2.0L; Outlander 2.4L: 4B12
  { id: 6823, tahun: '2012–2019', kode_mesin: '4B11 2.0L 4-Silinder MIVEC DOHC 16V', kapasitas_cc: '1998 cc', tipe_transmisi: 'CVT', detail_transmisi: 'CVT (INVECS-III) / Manual 5-Speed' },
  { id: 6822, kode_mesin: '4B12 2.4L 4-Silinder MIVEC DOHC 16V', kapasitas_cc: '2360 cc', tipe_transmisi: 'CVT', detail_transmisi: 'CVT (INVECS-III)' },

  // Lancer EX: 4B10 1.8L / 4B11 2.0L (bukan 4A91)
  { id: 6808, tahun: '2009–2015 (Lancer EX)', kode_mesin: '4B10 1.8L / 4B11 2.0L MIVEC DOHC 16V', kapasitas_cc: '1798 cc / 1998 cc',
    tipe_transmisi: 'CVT', detail_transmisi: 'CVT (INVECS-III) / Manual 5-Speed' },
]);
