'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // === CHEVROLET ===
    // Spin: 1.5 bensin (1485 cc), 1.2 bensin (1206 cc), 1.3 turbodiesel (1248 cc)
    { id: 6978, tahun: '2013–2016', kode_mesin: '1.5L DOHC 16V Dual VVT', kapasitas_cc: '1485 cc', tipe_transmisi: 'AT 6-speed / Manual 5-speed' },
    { id: 6979, tahun: '2013–2016', kode_mesin: '1.3L 4-Silinder Multijet Common Rail Turbo Diesel', kapasitas_cc: '1248 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed' },
    // Trax: 1.4 Ecotec Turbo (1364 cc) 6AT
    { id: 6975, tahun: '2015–2020', kode_mesin: '1.4L Ecotec Turbocharged DOHC (LUJ/LUV)', kapasitas_cc: '1364 cc', tipe_transmisi: 'AT', detail_transmisi: '6-Speed Automatic Tiptronic' },
    // Captiva Diesel: 2.0L VCDi Turbo Diesel (1991 cc)
    { id: 6973, tahun: '2008–2018', kode_mesin: '2.0L VCDi Common Rail Turbo Diesel (Z20S / Z20D1)', kapasitas_cc: '1991 cc', tipe_transmisi: 'AT', detail_transmisi: '6-Speed Automatic with Tiptronic' },
    // Trailblazer & Colorado: Duramax 2.5L / 2.8L (2499 cc / 2776 cc)
    { id: 6974, tahun: '2012–2020', bahan_bakar: 'Diesel', kode_mesin: 'Duramax 2.5L / 2.8L VGT Common Rail Turbo Diesel', kapasitas_cc: '2499 cc / 2776 cc', tipe_transmisi: 'AT' },
    { id: 6982, tahun: '2012–2020', kode_mesin: 'Duramax 2.5L / 2.8L VGT Common Rail Turbo Diesel', kapasitas_cc: '2499 cc / 2776 cc', tipe_transmisi: 'Manual / AT' },
    // Orlando: Bensin 1.8 Ecotec, bukan diesel!
    { id: 6327, bahan_bakar: 'Bensin' },
    // Unverified Chevrolet
    { ids: [6968, 6969, 6970, 6971, 6972, 6976, 6977, 6980, 6981, 6983], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U },

    // === RENAULT ===
    // Kiger: Bensin 1.0 SCe (999 cc) MT / 1.0 Turbo CVT
    { id: 7464, tahun: '2021–sekarang', kode_mesin: '1.0L SCe 3-Silinder DOHC (B4D)', kapasitas_cc: '999 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed' },
    { id: 7465, tahun: '2021–sekarang', kode_mesin: '1.0L HRA0 Turbocharged DOHC', kapasitas_cc: '999 cc', tipe_transmisi: 'CVT', detail_transmisi: 'X-Tronic CVT' },
    // Triber & Kwid: 1.0 SCe (999 cc)
    { ids: [7469, 7470], tahun: '2019–sekarang', kategori: 'MPV 7-seat', kode_mesin: '1.0L SCe 3-Silinder (B4D)', kapasitas_cc: '999 cc', tipe_transmisi: 'Manual / AMT' },
    { ids: [7475, 7476, 7477], tahun: '2016–sekarang', kategori: 'City Car', kode_mesin: '1.0L SCe 3-Silinder (B4D)', kapasitas_cc: '999 cc', tipe_transmisi: 'Manual / AMT' },
    // Koleos: QR25DE 2.5L DOHC Bensin (2488 cc) CVT
    { ids: [7466, 7467, 7468], tahun: '2016–sekarang', kode_mesin: 'QR25DE 2.5L 4-Silinder DOHC 16V', kapasitas_cc: '2488 cc', tipe_transmisi: 'CVT', detail_transmisi: 'X-Tronic CVT with 7-speed Manual Mode' },
    // Duster: K9K 1.5 dCi Turbo Diesel (1461 cc)
    { id: 7463, tahun: '2013–2019', kode_mesin: 'K9K 1.5L dCi Turbo Diesel Common Rail', kapasitas_cc: '1461 cc', tipe_transmisi: 'Manual', detail_transmisi: 'Manual 5-speed / 6-speed' },
    // Unverified Renault
    { ids: [7471, 7472, 7473, 7474, 7478, 7479, 7480, 7481], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U },

    // === OPEL ===
    // Seluruh baris Opel jadul bersihkan dari template mesin modern
    { ids: [7413, 7414, 7415, 7416, 7417, 7418, 7419, 7420, 7421, 7422, 7423], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U, detail_transmisi: U },

    // === VOLVO ===
    // Model lawas dibersihkan dari template Drive-E 2.0L
    { ids: [7515, 7516, 7517, 7518, 7519, 7520, 7521, 7522, 7523, 7524, 7525], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U, detail_transmisi: U },
    // XC40, XC60, XC90 Recharge PHEV / MHEV
    { id: 7508, tahun: '2020–sekarang', kode_mesin: 'B4204T 2.0L Turbo / T5 Recharge PHEV', kapasitas_cc: '1969 cc', tipe_transmisi: 'AT' },
    { id: 7509, tahun: '2018–sekarang', kode_mesin: 'B4204T 2.0L Turbo / T8 Recharge PHEV', kapasitas_cc: '1969 cc', tipe_transmisi: 'AT' },
    { id: 7510, tahun: '2016–sekarang', kode_mesin: 'B4204T 2.0L Turbo / T8 Recharge PHEV', kapasitas_cc: '1969 cc', tipe_transmisi: 'AT' },
    { id: 7514, tahun: '2017–sekarang', kode_mesin: 'B4204T 2.0L Turbo / T8 Recharge PHEV', kapasitas_cc: '1969 cc', tipe_transmisi: 'AT' },

    // === DFSK ===
    // Glory 560 / 580 / i-Auto: SFG15T 1.5L Turbo (1498 cc)
    { id: 7143, tahun: '2019–sekarang', kode_mesin: 'SFG15T 1.5L Turbocharged DOHC', kapasitas_cc: '1498 cc', tipe_transmisi: 'Manual / CVT' },
    { id: 7144, tahun: '2018–sekarang', kode_mesin: 'SFG15T 1.5L Turbocharged DOHC', kapasitas_cc: '1498 cc', tipe_transmisi: 'Manual / CVT' },
    { id: 7132, tahun: '2020–sekarang', kode_mesin: 'SFG15T 1.5L Turbocharged DOHC', kapasitas_cc: '1498 cc', tipe_transmisi: 'CVT' },
    // Super Cab: DK15 1.5L Bensin / 1.3L SFD Turbodiesel
    { ids: [7141, 7142], tahun: '2017–sekarang', kategori: 'Pickup / Commercial', kode_mesin: 'DK15 1.5L DOHC / 1.3L SFD Turbo Diesel', kapasitas_cc: '1498 cc / 1248 cc', tipe_transmisi: 'Manual' },
    // DFSK unverified
    { ids: [7134, 7147], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U },

    // === SUBARU ===
    // BRZ: FA20 2.0L Boxer (2012–2020, 1998 cc) / FA24D 2.4L Boxer (2022+, 2387 cc)
    { ids: [7484, 7485], tahun: '2022–sekarang', kode_mesin: 'FA24D 2.4L 4-Silinder Boxer DOHC Direct Injection', kapasitas_cc: '2387 cc', tipe_transmisi: 'AT / MT', detail_transmisi: '6-Speed AT / 6-Speed Manual' },
    // WRX & WRX STI (VAG / VAB / VB)
    { id: 7488, tahun: '2022–sekarang', kode_mesin: 'FA24F 2.4L 4-Silinder Boxer Turbo Direct Injection', kapasitas_cc: '2387 cc', tipe_transmisi: 'CVT / MT', detail_transmisi: 'Subaru Performance Transmission (SPT CVT) / 6-Speed MT' },
    { id: 7500, tahun: '2022–sekarang', kode_mesin: 'FA24F 2.4L 4-Silinder Boxer Turbo Direct Injection', kapasitas_cc: '2387 cc', tipe_transmisi: 'CVT', detail_transmisi: 'Subaru Performance Transmission (SPT CVT)' },
    { id: 7489, tahun: '2014–2021', kode_mesin: 'EJ257 2.5L 4-Silinder Boxer Turbo DOHC', kapasitas_cc: '2457 cc', tipe_transmisi: 'Manual', detail_transmisi: '6-Speed Manual Close-Ratio' },
    // Forester: FB20D 2.0L Boxer (1995 cc) Lineartronic CVT
    { id: 7493, tahun: '2022–sekarang', kode_mesin: 'FB20D 2.0L 4-Silinder Boxer DOHC', kapasitas_cc: '1995 cc', tipe_transmisi: 'CVT', detail_transmisi: 'Lineartronic CVT' },
    // Crosstrek
    { id: 7491, tahun: '2023–sekarang', kode_mesin: 'FB20D 2.0L 4-Silinder Boxer DOHC', kapasitas_cc: '1995 cc', tipe_transmisi: 'CVT', detail_transmisi: 'Lineartronic CVT' },
    // Outback: mesin Subaru Boxer FB25 2.5L (bukan mesin Nissan QR25 / Toyota 2TR!)
    { id: 7495, tahun: '2023–sekarang', kode_mesin: 'FB25D 2.5L 4-Silinder Boxer DOHC', kapasitas_cc: '2498 cc', tipe_transmisi: 'CVT', detail_transmisi: 'Lineartronic CVT' },
    // Unverified Subaru
    { ids: [7486, 7487, 7499, 7501], kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U },

    // === LEXUS ===
    // LX600: Bensin V35A-FTS V6 Twin-Turbo (3444 cc), bukan diesel!
    { id: 6375, bahan_bakar: 'Bensin' },
    // LX 570: 3UR-FE 5.7L V8 Dual VVT-i (5663 cc), 8AT
    { id: 7360, tahun: '2015–2021', kode_mesin: '3UR-FE 5.7L V8 DOHC 32V Dual VVT-i', kapasitas_cc: '5663 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },
    // LM 350: 2GR-FKS 3.5L V6 (3456 cc), Direct Shift 8AT
    { id: 7359, tahun: '2020–2023', kode_mesin: '2GR-FKS 3.5L V6 Dual VVT-i', kapasitas_cc: '3456 cc', tipe_transmisi: 'AT', detail_transmisi: 'Direct Shift 8-Speed Automatic' },
    // ES 250: A25A-FKS 2.5L Dynamic Force (2487 cc), 8AT
    { id: 7357, tahun: '2018–sekarang', kode_mesin: 'A25A-FKS 2.5L Dynamic Force Dual VVT-i', kapasitas_cc: '2487 cc', tipe_transmisi: 'AT', detail_transmisi: 'Direct Shift 8-Speed Automatic' },
    // LS 500: V35A-FTS 3.5L V6 Twin-Turbo (3444 cc), 10AT
    { id: 7358, tahun: '2018–sekarang', kode_mesin: 'V35A-FTS 3.5L V6 Twin-Turbo Direct Injection', kapasitas_cc: '3444 cc', tipe_transmisi: 'AT', detail_transmisi: '10-Speed Direct Shift Automatic' },
    // RX 350 Luxury: 2GR-FKS 3.5L V6 / T24A-FTS 2.4L Turbo
    { id: 7362, tahun: '2016–sekarang', kode_mesin: '2GR-FKS 3.5L V6 / T24A-FTS 2.4L Turbo', kapasitas_cc: '3456 cc / 2393 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Automatic' },
    // NX 250 & UX 250
    { id: 7361, tahun: '2022–sekarang', kode_mesin: 'A25A-FKS 2.5L Dynamic Force', kapasitas_cc: '2487 cc', tipe_transmisi: 'AT', detail_transmisi: 'Direct Shift 8-Speed Automatic' },
    { id: 7363, tahun: '2019–sekarang', kode_mesin: 'M20A-FXS 2.0L Hybrid System', kapasitas_cc: '1987 cc', tipe_transmisi: 'E-CVT' }
  ]);
  process.exit(0);
})();
