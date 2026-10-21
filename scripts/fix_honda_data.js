'use strict';
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

applyFixes([
  // Civic Type R (FK8): K20C1 2.0L i-VTEC Turbo, 6MT, hatchback
  { id: 6796, tahun: '2017–2021 (FK8)', kode_mesin: 'K20C1 2.0L 4-Silinder i-VTEC Turbo DOHC 16V', kapasitas_cc: '1996 cc',
    tipe_transmisi: 'Manual', detail_transmisi: 'Manual 6-Speed, FWD', kategori: 'Hatchback Premium', kapasitas_oli: U },
  { id: 6530, tahun: '2017–2021 (FK8)', kategori: 'Hatchback Premium', kode_mesin: 'K20C1 2.0L 4-Silinder i-VTEC Turbo DOHC 16V', kapasitas_cc: '1996 cc' },

  // Civic RS Turbo
  { id: 6795, tahun: '2016–sekarang', kode_mesin: 'L15B7 1.5L VTEC Turbo (FC, 2016–2021) / L15CA 1.5L VTEC Turbo (FE, 2022–sekarang)',
    kapasitas_cc: '1498 cc', tipe_transmisi: 'CVT', detail_transmisi: 'CVT (Earth Dreams), FWD' },

  // Kategori / tahun salah
  { id: 6522, kategori: 'Hatchback' },
  { id: 6801, kategori: 'MPV' },
  { id: 6800, tahun: '2024–sekarang' },
  { id: 6200, tahun: '2023–sekarang', kode_mesin: 'L15Z1 1.5L SOHC i-VTEC', kapasitas_cc: '1497 cc' },

  // BR-V / Brio generik: pakai mesin yang benar
  { id: 6799, tahun: '2016–2022', kode_mesin: 'L15Z1 1.5L SOHC i-VTEC', kapasitas_cc: '1497 cc', tipe_transmisi: 'CVT', detail_transmisi: 'CVT / Manual 5-Speed' },
  { id: 6790, tahun: '2012–sekarang', kode_mesin: 'L12B3 1.2L SOHC i-VTEC', kapasitas_cc: '1199 cc', detail_transmisi: 'CVT / Manual 5-Speed' },

  // Baris generik/duplikat yang tidak bisa diverifikasi: hapus nilai template yang salah
  { id: 6791, ids: [6792, 6793, 6794, 6797, 6798], kode_mesin: U, kapasitas_cc: U, detail_transmisi: U, kapasitas_oli: U },
]);
