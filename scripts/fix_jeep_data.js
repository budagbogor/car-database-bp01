'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Wrangler & Cherokee di Indonesia kebanyakan Bensin (bukan diesel)
    { ids: [6312, 6314], bahan_bakar: 'Bensin' },

    // Gladiator: Di Indonesia bermesin Pentastar 3.6L V6 Bensin, bukan diesel
    { id: 7389, tahun: '2020–sekarang', bahan_bakar: 'Bensin', kategori: 'Double Cabin 4x4',
      kode_mesin: 'Pentastar 3.6L V6 24V VVT', kapasitas_cc: '3604 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic (850RE)' },

    // Wrangler JL (2018–sekarang): 2.0L Turbo Hurricane (1995 cc) atau Pentastar 3.6L V6
    { id: 7371, tahun: '2018–sekarang', kode_mesin: '2.0L I4 DOHC Direct-Injection Turbo Hurricane', kapasitas_cc: '1995 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },
    { id: 7366, tahun: '2018–sekarang', kode_mesin: '2.0L I4 Turbo Hurricane / Pentastar 3.6L V6', kapasitas_cc: '1995 cc / 3604 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },

    // Wrangler JK (2007–2018): 3.8L V6 (2007–2011) atau Pentastar 3.6L V6 (2012–2018)
    { id: 7372, tahun: '2007–2018', kode_mesin: 'Pentastar 3.6L V6 (2012+) / EGH 3.8L V6 (2007–2011)', kapasitas_cc: '3604 cc / 3778 cc', tipe_transmisi: 'AT', detail_transmisi: '5-Speed Automatic / 4-Speed Automatic' },
    { ids: [7367, 7368], tahun: '2007–2018', kode_mesin: 'Pentastar 3.6L V6 / EGH 3.8L V6', kapasitas_cc: '3604 cc / 3778 cc', tipe_transmisi: 'AT' },

    // Grand Cherokee WK2 (2011–2021): Pentastar 3.6L V6 / 5.7L HEMI V8 (SRT: 6.4L HEMI V8)
    { ids: [7375, 7376, 7377, 7378, 7379], tahun: '2011–2021', kode_mesin: 'Pentastar 3.6L V6 DOHC 24V', kapasitas_cc: '3604 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },
    { id: 7380, tahun: '2012–2021', kode_mesin: '6.4L HEMI V8 (SRT-8) / 6.2L Supercharged HEMI V8 (Trackhawk)', kapasitas_cc: '6417 cc / 6166 cc', tipe_transmisi: 'AT' },
    { id: 7381, tahun: '2022–sekarang', kode_mesin: 'Pentastar 3.6L V6 / 2.0L Turbo 4xe PHEV', kapasitas_cc: '3604 cc / 1995 cc', tipe_transmisi: 'AT' },

    // Compass: 1.4L MultiAir Turbo (1368 cc) / 2.4L Tigershark
    { id: 7383, tahun: '2018–sekarang', kode_mesin: '1.4L MultiAir Turbo', kapasitas_cc: '1368 cc', tipe_transmisi: 'AT', detail_transmisi: '7-Speed Dual Clutch (DDCT)' },
    { id: 7384, tahun: '2015–2020', kode_mesin: '1.4L MultiAir Turbo', kapasitas_cc: '1368 cc', tipe_transmisi: 'AT' },

    // Cherokee KL: 2.4L Tigershark (2360 cc) / 3.2L Pentastar V6 (3239 cc)
    { id: 7387, tahun: '2014–2020', kode_mesin: '2.4L Tigershark MultiAir 2 / 3.2L Pentastar V6', kapasitas_cc: '2360 cc / 3239 cc', tipe_transmisi: 'AT', detail_transmisi: '9-Speed Automatic (948TE)' },

    // Jeep lawas / tidak jelas
    { ids: [7369, 7370, 7373, 7374, 7382, 7385, 7386, 7388, 7390, 7391], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U, detail_transmisi: U }
  ]);
  process.exit(0);
})();
