'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Truk & Bus: Kategori dan Bahan Bakar yang Benar
    { id: 7352, kategori: 'Truk Heavy Duty', bahan_bakar: 'Diesel', kode_mesin: 'OM501 LA 11.9L V6 Turbo Diesel', kapasitas_cc: '11946 cc', tipe_transmisi: 'Manual / AMT' },
    { ids: [7345, 7346, 7347, 7348], kategori: 'Chassis Bus', bahan_bakar: 'Diesel', tipe_transmisi: 'Manual / AT' },

    // E-Class W213 (2016–sekarang): E200, E250, E300 adalah BENSIN di Indonesia (M274 / M264), bukan diesel!
    { id: 6289, bahan_bakar: 'Bensin', kode_mesin: 'M274 / M264 2.0L Turbo', kapasitas_cc: '1991 cc' },
    { ids: [7270, 7273, 7274], tahun: '2016–2023', kode_mesin: 'M274 / M264 2.0L 4-Silinder Turbocharged', kapasitas_cc: '1991 cc', tipe_transmisi: 'AT', detail_transmisi: '9G-TRONIC 9-Speed Automatic' },
    { id: 7278, tahun: '2018–2023', kode_mesin: 'M256 3.0L Inline-6 Turbo + EQ Boost (AMG)', kapasitas_cc: '2999 cc', tipe_transmisi: 'AT', detail_transmisi: 'AMG SPEEDSHIFT TCT 9G' },

    // C-Class W205 / W206
    { ids: [7262, 7263, 7264, 7265], tahun: '2014–sekarang', tipe_transmisi: 'AT', detail_transmisi: '7G-TRONIC / 9G-TRONIC' },

    // S-Class W222 / W223
    { ids: [7279, 7280, 7283], tahun: '2014–sekarang', kode_mesin: 'M276 3.0L Biturbo (W222) / M256 3.0L Turbo EQ Boost (W223)', kapasitas_cc: '2996 cc / 2999 cc', tipe_transmisi: 'AT', detail_transmisi: '7G-TRONIC / 9G-TRONIC' },
    { ids: [7281, 7282], tahun: '2014–sekarang', kode_mesin: 'M278 4.7L Biturbo V8 / M176 4.0L Biturbo V8', kapasitas_cc: '4663 cc / 3982 cc', tipe_transmisi: 'AT', detail_transmisi: '7G-TRONIC / 9G-TRONIC' },

    // Maybach GLS 600 & S 580: M176 / M177 4.0L V8 Biturbo (bukan 2.0L Turbo!)
    { id: 7344, tahun: '2021–sekarang', kategori: 'SUV Ultra-Luxury', kode_mesin: 'M177 4.0L V8 Biturbo + EQ Boost', kapasitas_cc: '3982 cc', tipe_transmisi: 'AT', detail_transmisi: '9G-TRONIC' },
    { id: 7342, tahun: '2021–sekarang', kategori: 'Sedan Ultra-Luxury', kode_mesin: 'M176 4.0L V8 Biturbo + EQ Boost', kapasitas_cc: '3982 cc', tipe_transmisi: 'AT', detail_transmisi: '9G-TRONIC' },
    { id: 7343, tahun: '2021–sekarang', kategori: 'Sedan Ultra-Luxury', kode_mesin: 'M279 6.0L V12 Biturbo', kapasitas_cc: '5980 cc', tipe_transmisi: 'AT', detail_transmisi: '9G-TRONIC' },

    // G-Class G63 AMG: M177 4.0L V8 Biturbo (bukan M264 2.0L Turbo!)
    { id: 7284, tahun: '2018–sekarang', kategori: 'SUV Premium / Offroad', kode_mesin: 'M177 4.0L V8 Biturbo AMG', kapasitas_cc: '3982 cc', tipe_transmisi: 'AT', detail_transmisi: 'AMG SPEEDSHIFT TCT 9G' },
    { id: 7286, tahun: '2015–2018', kategori: 'SUV Premium / Offroad', kode_mesin: 'M176 4.0L V8 Biturbo', kapasitas_cc: '3982 cc', tipe_transmisi: 'AT', detail_transmisi: '7G-TRONIC' },

    // AMG GT (C190 / X290)
    { id: 7311, tahun: '2017–2021', kategori: 'Coupe / Gran Coupe', kode_mesin: 'M178 4.0L V8 Biturbo AMG Dry Sump', kapasitas_cc: '3982 cc', tipe_transmisi: 'DCT', detail_transmisi: 'AMG SPEEDSHIFT DCT 7-Speed' },
    { id: 7310, tahun: '2019–sekarang', kategori: 'Coupe / Gran Coupe', kode_mesin: 'M177 4.0L V8 Biturbo AMG', kapasitas_cc: '3982 cc', tipe_transmisi: 'AT', detail_transmisi: 'AMG SPEEDSHIFT MCT 9G' },
    { id: 7309, tahun: '2019–sekarang', kategori: 'Coupe / Gran Coupe', kode_mesin: 'M256 3.0L Inline-6 Turbo + EQ Boost AMG', kapasitas_cc: '2999 cc', tipe_transmisi: 'AT', detail_transmisi: 'AMG SPEEDSHIFT TCT 9G' },

    // AMG A35 / CLA 45: M260 2.0 Turbo (A35) / M139 2.0 Turbo Handcrafted (CLA 45)
    { id: 7259, tahun: '2019–sekarang', kode_mesin: 'M260 2.0L 4-Silinder Turbocharged AMG', kapasitas_cc: '1991 cc', tipe_transmisi: 'DCT', detail_transmisi: 'AMG SPEEDSHIFT DCT 7G/8G' },
    { id: 7303, tahun: '2019–sekarang', kode_mesin: 'M139 2.0L 4-Silinder Turbocharged AMG Handcrafted', kapasitas_cc: '1991 cc', tipe_transmisi: 'DCT', detail_transmisi: 'AMG SPEEDSHIFT DCT 8G' },

    // GLE / GLS
    { ids: [7298, 7301], tahun: '2019–sekarang', kode_mesin: 'M256 3.0L Inline-6 Turbo + EQ Boost', kapasitas_cc: '2999 cc', tipe_transmisi: 'AT', detail_transmisi: '9G-TRONIC' },
    { id: 7297, tahun: '2015–2018', kode_mesin: 'M276 3.0L V6 Biturbo', kapasitas_cc: '2996 cc', tipe_transmisi: 'AT', detail_transmisi: '9G-TRONIC' },
    { id: 7300, tahun: '2016–2019', kode_mesin: 'M276 3.0L V6 Biturbo', kapasitas_cc: '2996 cc', tipe_transmisi: 'AT', detail_transmisi: '9G-TRONIC' },

    // V-Class V250 bensin (M274 2.0L Turbo)
    { id: 7324, bahan_bakar: 'Bensin', kode_mesin: 'M274 2.0L 4-Silinder Turbocharged', kapasitas_cc: '1991 cc', tipe_transmisi: 'AT', detail_transmisi: '7G-TRONIC / 9G-TRONIC' },

    // Baris chassis lama (W123, W124, W140, W201, W202, W203, W204, W205, W206, W220, W221, A140, A160, A190, C320, E220, E230, E320, E500, dll) yang ditempeli template M264/M254
    { ids: [7253, 7254, 7255, 7256, 7257, 7258, 7260, 7261, 7266, 7267, 7268, 7269, 7271, 7272, 7275, 7276, 7277,
           7287, 7288, 7289, 7290, 7291, 7292, 7293, 7294, 7302, 7304, 7305, 7306, 7307, 7308, 7312, 7313, 7314, 7341, 7355,
           7330, 7331, 7332, 7333, 7334, 7335, 7336, 7337, 7338, 7339, 7340],
      kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U, detail_transmisi: U }
  ]);
  process.exit(0);
})();
