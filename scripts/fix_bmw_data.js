'use strict';
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const applyFixes = require('./_apply_fixes');
const U = applyFixes.UNVERIFIED;

(async () => {
  await applyFixes([
    // Kategori salah di X5, X6, X7 (bukan Hatchback / Sedan, bukan Diesel secara default jika bensin)
    { ids: [6297, 6423, 6424], bahan_bakar: 'Bensin' },
    { ids: [7062, 7063, 7064, 7065], kategori: 'SUV Premium' },
    { ids: [7066, 7067], kategori: 'SUV Coupe Premium' },
    { ids: [7068, 7069], kategori: 'SUV Premium 7-seat', tahun: '2019–sekarang', kode_mesin: 'B58B30 3.0L 6-Silinder TwinPower Turbo', kapasitas_cc: '2998 cc' },
    { ids: [7070, 7071, 7072], kategori: 'SUV Hi-Performance', tahun: '2023–sekarang' },

    // iX (BEV, bukan bensin B48/B58!)
    { id: 7080, tahun: '2022–sekarang', kategori: 'SUV Listrik', bahan_bakar: 'Listrik (BEV)',
      kode_mesin: 'Dual PMSM Motor Listrik AWD (240 kW / 326 HP)', kapasitas_cc: 'N/A (Motor Listrik)', tipe_transmisi: 'Single-Speed' },
    { id: 7081, tahun: '2022–sekarang', kategori: 'SUV Listrik' },
    { id: 7082, tahun: '2023–sekarang', kategori: 'SUV Listrik' },
    { id: 7083, tahun: '2022–sekarang', kategori: 'SUV Listrik' },

    // Seri M yang cc-nya tercatat 1998cc (salah!)
    // M2 Competition F87: S55 3.0L Twin-Turbo (2979 cc)
    { id: 7036, tahun: '2018–2021', kode_mesin: 'S55B30 3.0L 6-Silinder M TwinPower Turbo', kapasitas_cc: '2979 cc', tipe_transmisi: 'M-DCT / MT', detail_transmisi: '7-Speed M Double Clutch (DCT)' },
    // M2 G87: S58 3.0L Twin-Turbo (2993 cc) 8-speed M Steptronic
    { ids: [7037, 7038], tahun: '2023–sekarang', kode_mesin: 'S58B30 3.0L 6-Silinder M TwinPower Turbo', kapasitas_cc: '2993 cc', tipe_transmisi: 'AT / MT', detail_transmisi: '8-Speed M Steptronic' },
    // M3 / M4 (G80/G82): S58 3.0L Twin-Turbo (2993 cc)
    { ids: [7039, 7040, 7041, 7042, 7044, 7045, 7046, 7047], tahun: '2021–sekarang', kode_mesin: 'S58B30 3.0L 6-Silinder M TwinPower Turbo', kapasitas_cc: '2993 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed M Steptronic' },

    // M5 / M8 (F90/F92): S63B44 4.4L V8 Twin-Turbo (4395 cc)
    { ids: [7048, 7049], tahun: '2018–sekarang', kode_mesin: 'S63B44 4.4L V8 M TwinPower Turbo', kapasitas_cc: '4395 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed M Steptronic' },

    // 440i M Sport: mesinnya B58B30 3.0L Turbo BMW (Bukan VQ35 Nissan / 2GR Toyota!)
    { id: 7003, tahun: '2016–sekarang', kode_mesin: 'B58B30 3.0L 6-Silinder Inline TwinPower Turbo', kapasitas_cc: '2998 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Steptronic Sport' },

    // 330i G20 (2019–sekarang) & 320i G20
    { ids: [6996, 6997, 6998], tahun: '2019–sekarang', kode_mesin: 'B48B20 2.0L 4-Silinder High-Output TwinPower Turbo', kapasitas_cc: '1998 cc', tipe_transmisi: 'AT', detail_transmisi: '8-Speed Steptronic Sport' },
    { ids: [6992, 6993], tahun: '2019–sekarang', kode_mesin: 'B48B20 2.0L 4-Silinder TwinPower Turbo', kapasitas_cc: '1998 cc', tipe_transmisi: 'AT' },

    // 520i / 530i G30 (2017–2023)
    { ids: [7004, 7005], tahun: '2017–2023', kode_mesin: 'B48B20 2.0L 4-Silinder TwinPower Turbo', kapasitas_cc: '1998 cc', tipe_transmisi: 'AT' },
    { ids: [7007, 7008, 7009], tahun: '2017–2023', kode_mesin: 'B48B20 2.0L 4-Silinder High-Output TwinPower Turbo', kapasitas_cc: '1998 cc', tipe_transmisi: 'AT' },

    // X3 / X4 G01/G02
    { ids: [7055, 7056, 7057], kategori: 'SUV Compact / Crossover', tahun: '2018–sekarang', kode_mesin: 'B48B20 2.0L 4-Silinder TwinPower Turbo', kapasitas_cc: '1998 cc', tipe_transmisi: 'AT' },
    { ids: [7058, 7060, 7061], kategori: 'SUV Compact / Crossover', tahun: '2018–sekarang', kode_mesin: 'B48B20 2.0L 4-Silinder High-Output TwinPower Turbo', kapasitas_cc: '1998 cc', tipe_transmisi: 'AT' },
    { ids: [7054, 7059], kategori: 'SUV Hi-Performance', tahun: '2019–sekarang', kode_mesin: 'S58B30 3.0L 6-Silinder M TwinPower Turbo', kapasitas_cc: '2993 cc', tipe_transmisi: 'AT' },

    // X5 / X6 40i (G05/G06)
    { ids: [7065, 7067], tahun: '2019–sekarang', kode_mesin: 'B58B30 3.0L 6-Silinder Inline TwinPower Turbo', kapasitas_cc: '2998 cc', tipe_transmisi: 'AT' },

    // 840i (G14/G15/G16): B58 3.0L Turbo
    { ids: [7017, 7018, 7019], tahun: '2019–sekarang', kode_mesin: 'B58B30 3.0L 6-Silinder Inline TwinPower Turbo', kapasitas_cc: '2998 cc', tipe_transmisi: 'AT' },

    // Z4 G29 (2019–sekarang)
    { id: 7085, tahun: '2019–sekarang', kode_mesin: 'B48B20 2.0L 4-Silinder TwinPower Turbo', kapasitas_cc: '1998 cc', tipe_transmisi: 'AT' },
    { id: 7087, tahun: '2019–sekarang', kode_mesin: 'B58B30 3.0L 6-Silinder Inline TwinPower Turbo', kapasitas_cc: '2998 cc', tipe_transmisi: 'AT' },

    // Baris kode chassis lawas (E12, E21, E23, E24, E28, E30, E31, E32, E34, E36, E38, E39, E46, E60, E90, Z3, Z8, dll) yang ditempeli template B48/B58 2010-sekarang
    { ids: [6987, 6988, 6994, 6995, 6999, 7001, 7002, 7006, 7010, 7011, 7012, 7014, 7020,
           7021, 7022, 7023, 7024, 7025, 7026, 7027, 7028, 7029, 7030, 7031, 7032, 7033, 7034, 7035,
           7043, 7052, 7062, 7063, 7064, 7066, 7074, 7075, 7076, 7077, 7078, 7084, 7086, 7088],
      kode_mesin: U, kapasitas_cc: U, tipe_transmisi: U, detail_transmisi: U }
  ]);
  process.exit(0);
})();
