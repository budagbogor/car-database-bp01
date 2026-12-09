'use strict';
require('dotenv').config();
const pool = require('../db');

const FUEL_HYBRID = 'Bensin + Listrik (Hybrid HEV / PHEV)';
const FUEL_BEV    = 'Listrik (BEV)';
const FUEL_BENSIN = 'Bensin';

function parseCC(ccStr) {
  if (!ccStr) return null;
  const m = String(ccStr).match(/(\d{3,4})\s*cc/i) || String(ccStr).match(/(\d{3,4})/);
  return m ? parseInt(m[1], 10) : null;
}

function getStartYear(tahunStr) {
  if (!tahunStr) return 2020;
  const m = String(tahunStr).match(/(19\d{2}|20\d{2})/);
  return m ? parseInt(m[1], 10) : 2020;
}

function isHybrid(bahanBakar) {
  return /hybrid|hev|phev/i.test(bahanBakar || '');
}

function isBEV(bahanBakar) {
  return /listrik|bev/i.test(bahanBakar || '') && !/bensin/i.test(bahanBakar || '');
}

function getCoolantSpec(r) {
  const brand = (r.merek || '').toUpperCase().trim();
  const model = (r.model || '').toLowerCase();
  const fuel  = r.bahan_bakar || '';
  const cc    = parseCC(r.kapasitas_cc);
  const yr    = getStartYear(r.tahun);
  const bev   = isBEV(fuel);
  const hyb   = isHybrid(fuel);
  const diesel = /diesel/i.test(fuel);

  let tipe = '';
  let cap  = '';

  // ── 1. TIPE COOLANT PER MEREK & POWERTRAIN ────────────────────────────────
  if (brand === 'TOYOTA' || brand === 'LEXUS') {
    if (bev) {
      tipe = 'Toyota Super Long Life Coolant (SLLC) Pink / Low-Conductivity EV Coolant — Sirkuit Baterai HV & Inverter/Motor';
    } else if (hyb) {
      tipe = 'Mesin: Toyota Super Long Life Coolant (SLLC) Pink (P-OAT 50/50) | Inverter Hybrid: Toyota SLLC Pink (Sirkuit Terpisah)';
    } else if (yr < 2004) {
      tipe = 'Toyota Long Life Coolant (LLC) Merah / Super Long Life Coolant (SLLC) Pink (P-OAT, Bebas Silikat & Borat)';
    } else {
      tipe = 'Toyota Super Long Life Coolant (SLLC) — Pink / Merah Muda (P-OAT, Pre-Mixed 50/50, Bebas Silikat & Borat)';
    }
  } else if (brand === 'DAIHATSU') {
    if (hyb) {
      tipe = 'Mesin: Daihatsu / Toyota SLLC Pink (P-OAT 50/50) | Inverter e-SMART: SLLC Pink (Sirkuit Terpisah)';
    } else {
      tipe = 'Daihatsu Super Long Life Coolant (SLLC) — Pink / Merah Muda (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
    }
  } else if (brand === 'HONDA') {
    if (bev) {
      tipe = 'Honda Low-Conductivity EV Coolant / Type 2 Blue EV — Sirkuit Baterai HV & Motor/Inverter';
    } else if (hyb) {
      tipe = 'Honda Long Life Antifreeze/Coolant Type 2 — Biru (P-OAT 50/50) — Sirkuit Mesin & Inverter/Motor Hybrid';
    } else {
      tipe = 'Honda Long Life Antifreeze/Coolant Type 2 — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat & Borat)';
    }
  } else if (brand === 'MITSUBISHI') {
    if (hyb) {
      tipe = 'Mitsubishi Super Long Life Coolant (SLLC) Premium — Biru (P-OAT 50/50) — Sirkuit Mesin & Inverter/Motor Hybrid';
    } else if (yr < 2010) {
      tipe = 'Mitsubishi Long Life Coolant (LLC) — Hijau (P-OAT 50/50, Bebas Silikat)';
    } else {
      tipe = 'Mitsubishi Super Long Life Coolant (SLLC) — Biru / Hijau (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
    }
  } else if (brand === 'SUZUKI') {
    if (bev) {
      tipe = 'Suzuki Low-Conductivity EV Coolant (Biru — P-OAT, Sirkuit Baterai HV & eAxle)';
    } else if (yr < 2010) {
      tipe = 'Suzuki Long Life Coolant (LLC) — Hijau (P-OAT 50/50)';
    } else {
      tipe = 'Suzuki Super Long Life Coolant (SLLC) — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
    }
  } else if (brand === 'NISSAN' || brand === 'DATSUN') {
    if (hyb) {
      tipe = 'Nissan Long Life Coolant L255N — Biru (P-OAT 50/50) — Sirkuit Mesin Generator & Inverter e-Power Terpisah';
    } else if (yr < 2009) {
      tipe = 'Nissan Long Life Coolant L250 — Hijau (P-OAT 50/50)';
    } else {
      tipe = 'Nissan Long Life Coolant L255N / L248 — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
    }
  } else if (brand === 'MAZDA') {
    if (hyb) {
      tipe = 'Mazda FL22 Long Life Coolant — Hijau (P-OAT 55/45) — Sirkuit Mesin & Inverter/Baterai PHEV';
    } else {
      tipe = 'Mazda FL22 Long Life Coolant — Hijau (P-OAT, Pre-Mixed 55/45, Bebas Silikat)';
    }
  } else if (brand === 'SUBARU') {
    if (bev) {
      tipe = 'Subaru / Toyota EV Super Coolant (Low-Conductivity — Sirkuit Baterai HV & Motor/Inverter)';
    } else {
      tipe = 'Subaru Super Coolant — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
    }
  } else if (brand === 'ISUZU') {
    tipe = 'Isuzu Long Life Coolant (LLC) — Hijau / Merah (OAT / P-OAT 50/50, Heavy-Duty Anti-Kavitasi Diesel)';
  } else if (brand === 'HINO') {
    tipe = 'Hino Genuine Long Life Coolant (LLC) — Merah / Pink (Heavy-Duty OAT 50/50, Anti-Kavitasi Liner Diesel)';
  } else if (brand === 'HYUNDAI' || brand === 'KIA') {
    if (bev) {
      tipe = 'Hyundai/Kia Low-Conductivity EV Coolant (BSC-2 — Biru Khusus Baterai HV & Inverter; JANGAN dicampur coolant biasa)';
    } else if (hyb) {
      tipe = 'Hyundai/Kia Pink Long Life Coolant (P-OAT 50/50) — Sirkuit Mesin & Inverter Hybrid (Ganti sesuai jadwal ATPM)';
    } else if (yr >= 2020) {
      tipe = 'Hyundai/Kia Long Life Coolant — Pink (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
    } else {
      tipe = 'Hyundai/Kia Long Life Coolant — Hijau (P-OAT, Pre-Mixed 50/50; 2020+ beralih ke Pink)';
    }
  } else if (brand === 'BMW' || brand === 'MINI') {
    if (bev) {
      tipe = 'BMW HT-12 EV Coolant — Hijau (Si-OAT Low-Conductivity, Sirkuit Baterai HV & eDrive)';
    } else if (yr >= 2018 || hyb) {
      tipe = 'BMW Lifetime Coolant HT-12 — Hijau (Si-OAT, Bebas Nitrit & Fosfat, Campuran 50/50)';
    } else {
      tipe = 'BMW Lifetime Coolant 87 / G48 — Biru (HOAT, Bebas Nitrit & Fosfat, Campuran 50/50)';
    }
  } else if (brand === 'MERCEDES') {
    if (bev) {
      tipe = 'Mercedes-Benz MB 325.6 / 326.6 EV Coolant (G40 — Pink, Si-OAT Low-Conductivity, Sirkuit Baterai HV & eATS)';
    } else if (yr >= 2014 || hyb) {
      tipe = 'Mercedes-Benz MB 325.6 / 326.6 (G40) — Pink / Merah Muda (Si-OAT, Bebas Nitrit & Fosfat)';
    } else {
      tipe = 'Mercedes-Benz MB 325.0 (G48) — Biru / Hijau Kebiruan (HOAT, Bebas Fosfat)';
    }
  } else if (brand === 'VOLKSWAGEN' || brand === 'AUDI') {
    if (bev) {
      tipe = 'VW G12evo EV Coolant — Pink / Ungu (Si-OAT, Sirkuit Thermal Management Baterai HV & Motor Listrik)';
    } else if (yr >= 2019) {
      tipe = 'VW TL 774-L (G12evo) — Pink / Ungu (Si-OAT, Kompatibel Mundur dengan G13/G12++)';
    } else if (yr >= 2012) {
      tipe = 'VW TL 774-J (G13) / G12evo — Ungu / Pink (Si-OAT)';
    } else {
      tipe = 'VW TL 774-G (G12++) / G12evo — Pink / Ungu (Si-OAT)';
    }
  } else if (brand === 'VOLVO') {
    if (bev) {
      tipe = 'Volvo Coolant VCS-2 EV — Kuning / Hijau (OAT Low-Conductivity, Sirkuit Baterai HV & e-Motor)';
    } else if (yr >= 2021 || hyb) {
      tipe = 'Volvo Coolant VCS / VCS-2 — Kuning / Hijau (OAT, Pre-Mixed 50/50)';
    } else {
      tipe = 'Volvo Coolant VCS — Hijau Kebiruan (OAT, Bebas Nitrit & Fosfat)';
    }
  } else if (brand === 'PEUGEOT') {
    tipe = 'PSA B71 5110 (GlycoShell / Freecor DSC) — Biru / Hijau Kebiruan (OAT/Mo-OAT, Pre-Mixed)';
  } else if (brand === 'RENAULT') {
    if (bev) {
      tipe = 'Renault Glaceol RX Type E / Type D EV — Biru / Kuning (OAT, Sirkuit Baterai HV & Motor Listrik)';
    } else {
      tipe = 'Renault Glaceol RX Type D (Kuning/Hijau) / Type E (Biru, 2022+) — OAT Organik';
    }
  } else if (brand === 'OPEL' || brand === 'CHEVROLET') {
    tipe = 'GM Dex-Cool (GMW 3420) — Oranye (OAT, Bebas Silikat & Fosfat, Campuran 50/50)';
  } else if (brand === 'FORD') {
    if (yr >= 2019) {
      tipe = 'Ford Motorcraft Yellow (VC-13-G / WSS-M97B57-A1) — Kuning (P-OAT, Kompatibel dengan Dex-Cool/Orange)';
    } else {
      tipe = 'Ford Motorcraft Orange (WSS-M97B44-D / Dex-Cool OAT) — Oranye (Dapat upgrade ke Motorcraft Yellow)';
    }
  } else if (brand === 'JEEP') {
    if (hyb) {
      tipe = 'Mopar OAT 10-Year Coolant (MS.90032) — Ungu — Sirkuit Mesin 2.0T & Baterai/Inverter 4xe Terpisah';
    } else if (yr >= 2013) {
      tipe = 'Mopar OAT 10-Year / 150.000 Mile Coolant (MS.90032) — Ungu (OAT, JANGAN campur dengan HOAT)';
    } else {
      tipe = 'Mopar HOAT 5-Year Coolant (MS-9769 / G05) — Oranye / Kuning (HOAT)';
    }
  } else if (brand === 'BYD') {
    if (hyb) {
      tipe = 'BYD OAT Long Life Coolant (Merah/Pink, Pre-Mixed 50/50) — Sirkuit Mesin DM-i & Baterai Blade / Inverter';
    } else {
      tipe = 'BYD EV Organic Acid Coolant (OAT, Merah/Pink, Low-Conductivity) — Sirkuit Baterai Blade LFP & Motor/Inverter';
    }
  } else if (brand === 'WULING') {
    if (bev) {
      tipe = 'Wuling EV OAT Coolant (Merah/Pink, Low-Conductivity) — Sirkuit Motor Listrik, Inverter & Thermal Baterai';
    } else if (hyb) {
      tipe = 'Wuling OAT Long Life Coolant (Merah/Oranye 50/50) — Sirkuit Mesin 2.0L & Motor/Inverter DHT';
    } else {
      tipe = 'Wuling OAT Long Life Coolant (GM Dex-Cool Spec — Merah/Oranye, Pre-Mixed 50/50)';
    }
  } else if (brand === 'CHERY' || brand === 'JETOUR') {
    if (bev) {
      tipe = 'Chery EV Low-Conductivity OAT Coolant (Merah/Pink) — Sirkuit Baterai HV & eDrive';
    } else if (hyb) {
      tipe = 'Chery OAT Long Life Coolant (Merah/Pink 50/50) — Sirkuit Mesin & Sistem Hybrid CSH/SHS';
    } else {
      tipe = 'Chery / Jetour OAT Long Life Coolant — Merah / Pink (OAT, Pre-Mixed 50/50, Bebas Silikat)';
    }
  } else if (brand === 'MG') {
    if (bev) {
      tipe = 'MG / SAIC Low-Conductivity EV Coolant (OAT — Oranye/Pink, Sirkuit Baterai HV & Motor Listrik)';
    } else if (hyb) {
      tipe = 'MG / SAIC OAT Long Life Coolant (Oranye/Merah 50/50) — Sirkuit Mesin & Inverter Hybrid+';
    } else {
      tipe = 'MG / SAIC OAT Long Life Coolant (Dex-Cool Spec — Oranye/Merah, Pre-Mixed 50/50)';
    }
  } else if (brand === 'GWM') {
    if (bev) {
      tipe = 'GWM EV Low-Conductivity OAT Coolant (Merah/Pink) — Sirkuit Baterai HV & Motor Listrik';
    } else if (hyb) {
      tipe = 'GWM OAT Long Life Coolant (Merah/Pink 50/50) — Sirkuit Mesin & Motor/Inverter Hybrid DHT/Hi4-T';
    } else {
      tipe = 'GWM OAT Long Life Coolant — Merah / Pink (Pre-Mixed 50/50)';
    }
  } else if (brand === 'GEELY' || brand === 'SMART') {
    if (bev) {
      tipe = 'Geely / SEA Platform Low-Conductivity EV Coolant (OAT — Pink/Merah, Sirkuit Baterai HV & eDrive)';
    } else if (hyb) {
      tipe = 'Geely OAT Long Life Coolant (Pink/Merah 50/50) — Sirkuit Mesin & Sistem EM-i Hybrid';
    } else {
      tipe = 'Geely OAT Long Life Coolant — Pink / Merah (Pre-Mixed 50/50)';
    }
  } else if (brand === 'PROTON') {
    tipe = 'Proton Genuine Long Life Coolant — Hijau / Merah (OAT/P-OAT, Pre-Mixed 50/50)';
  } else {
    // AION, ALETRAA, BAIC, CHANGAN, DFSK, HONGQI, ICAR, LEAPMOTOR, Lepas, MAXUS, NETA, Polytron, VinFast, XPENG
    if (bev) {
      tipe = 'EV Low-Conductivity OAT Coolant (Pink / Biru Khusus EV) — Sirkuit Baterai HV, Inverter & Motor Listrik';
    } else if (hyb) {
      tipe = 'OAT Long Life Coolant (Merah / Pink 50/50) — Sirkuit Mesin & Inverter/Motor Hybrid';
    } else {
      tipe = 'OAT Long Life Coolant — Merah / Pink (Pre-Mixed 50/50, Bebas Silikat)';
    }
  }

  // ── 2. KAPASITAS COOLANT ──────────────────────────────────────────────────
  if (bev) {
    if (/air ev|seres e1|vf 3|lumin|mini ev|twizy|binguo|atto 1|neta v/i.test(model)) {
      cap = '± 3.5 – 5.5 L (Sirkuit Motor/Inverter & Baterai HV — cek reservoir)';
    } else if (/ioniq 5|ioniq 6|ev6|ev9|kona|eqe|eqs|i5|i7|ix|g 580|x9|mifa 9|denza d9|e-hs9|ex90|zeekr 009/i.test(model)) {
      cap = '± 10.0 – 14.5 L (Sirkuit Thermal Management Baterai HV & Dual/Single Motor — cek buku manual)';
    } else {
      cap = '± 6.5 – 9.5 L (Sirkuit Thermal Management Baterai HV & Motor/Inverter)';
    }
  } else if (hyb) {
    if (/ertiga|xl7|grand vitara|fronx/i.test(model) && brand === 'SUZUKI') {
      cap = '± 4.8 – 5.4 L (Mesin K15B/K15C; Baterai SHVS berpendingin udara)';
    } else if (/xm|tank 500|rx350h|cx-60|cx-80|s90|xc90|outlander|rav4|alphard|vellfire|palisade/i.test(model)) {
      cap = 'Mesin ± 7.0 – 9.0 L | Sirkuit Inverter/HV ± 2.0 – 3.0 L';
    } else {
      cap = 'Mesin ± 5.2 – 6.8 L | Sirkuit Inverter/HV ± 1.5 – 2.2 L';
    }
  } else if (brand === 'HINO' || (brand === 'ISUZU' && /elf|giga|nmr|nlr|fvr|fvz|traga/i.test(model))) {
    if (cc && cc >= 7000) cap = '± 18.0 – 25.0 L (Heavy-Duty Truck/Bus)';
    else if (cc && cc >= 4000) cap = '± 12.0 – 16.0 L (Medium-Duty Truck)';
    else cap = '± 8.5 – 11.0 L';
  } else if (diesel) {
    if (cc && cc >= 3000) cap = '± 9.5 – 12.5 L';
    else if (cc && cc >= 2200) cap = '± 8.0 – 10.0 L';
    else cap = '± 6.5 – 8.0 L';
  } else {
    // Bensin
    if (cc && cc <= 1250) cap = '± 4.0 – 5.0 L';
    else if (cc && cc <= 1650) cap = '± 5.0 – 6.2 L';
    else if (cc && cc <= 2100) cap = '± 6.2 – 7.5 L';
    else if (cc && cc <= 2800) cap = '± 7.5 – 9.0 L';
    else if (cc && cc > 2800) cap = '± 9.0 – 12.0 L';
    else cap = '± 5.5 – 7.0 L (Cek kapasitas fisik sesuai varian)';
  }

  return { tipe_coolant: tipe, kapasitas_coolant: cap };
}

function getTractionBatterySpec(r) {
  const brand = (r.merek || '').toUpperCase().trim();
  const model = (r.model || '').toLowerCase();
  const fuel  = r.bahan_bakar || '';
  const bev   = isBEV(fuel);
  const hyb   = isHybrid(fuel);

  // Check Mild Hybrid on ICE rows first
  if (!bev && !hyb) {
    if (brand === 'MAZDA' && /cx-60.*mhev/i.test(model)) {
      return 'Lithium-ion 48V (0.33 kWh — M Hybrid Boost 48V Mild Hybrid)';
    }
    if (brand === 'SUZUKI' && /shvs|mild hybrid/i.test(r.kode_mesin || '')) {
      return 'Lithium-ion 12V 6Ah / 10Ah (0.12 kWh — Sistem Mild Hybrid SHVS, Pendingin Udara)';
    }
    return 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';
  }

  // ── HYBRID (HEV / PHEV / MHEV) ────────────────────────────────────────────
  if (hyb) {
    if (brand === 'TOYOTA') {
      if (/zenix/i.test(model)) return 'Ni-MH (Nickel-Metal Hydride) 1.31 kWh (201.6V, 6.5Ah) — Pendingin Udara Kabin';
      if (/yaris cross/i.test(model)) return 'Lithium-ion 0.7 kWh (177.6V) — Pendingin Udara';
      if (/camry/i.test(model) && /xv50/i.test(model)) return 'Ni-MH 1.6 kWh (244.8V, 6.5Ah) — Pendingin Udara';
      if (/camry/i.test(model)) return 'Ni-MH 1.6 kWh (244.8V) / Lithium-ion 1.0 kWh (259V) — Pendingin Udara';
      if (/corolla cross/i.test(model)) return 'Ni-MH 1.31 kWh (201.6V) / Lithium-ion 0.85 kWh (2024+) — Pendingin Udara';
      if (/corolla altis|c-hr/i.test(model)) return 'Ni-MH 1.31 kWh (201.6V, 6.5Ah) — Pendingin Udara';
      if (/rav4.*phev/i.test(model)) return 'Lithium-ion (NMC) 18.1 kWh (355.2V) — PHEV, Pendingin AC/Cairan';
      if (/rav4/i.test(model)) return 'Ni-MH 1.6 kWh (244.8V) / Li-ion 18.1 kWh (PHEV)';
      if (/alphard|vellfire/i.test(model)) return 'Ni-MH (Bipolar) 1.2 kWh (201.6V) — Pendingin Udara';
      if (/prius/i.test(model)) return 'Lithium-ion 0.91 kWh (222V — HEV) / 13.6 kWh (PHEV)';
      return 'Ni-MH / Lithium-ion 1.0 – 1.6 kWh (Toyota Hybrid System)';
    }
    if (brand === 'LEXUS') {
      if (/nx350h/i.test(model)) return 'Lithium-ion 1.1 kWh (259V) — Lexus Hybrid Drive';
      if (/rx350h/i.test(model)) return 'Ni-MH (Bipolar) 1.2 kWh (244.8V) — Lexus Hybrid Drive';
      return 'Ni-MH / Lithium-ion 1.2 – 1.6 kWh (Lexus Hybrid Drive)';
    }
    if (brand === 'DAIHATSU') {
      if (/rocky/i.test(model)) return 'Lithium-ion 0.74 kWh (177.6V, 4.3Ah) — Series Hybrid e-SMART';
    }
    if (brand === 'HONDA') {
      if (/cr-z/i.test(model)) return 'Ni-MH 0.58 kWh (100.8V, 2010–2012) / Lithium-ion 0.62 kWh (144V, 2013+) — Honda IMA';
      if (/hr-v/i.test(model)) return 'Lithium-ion 1.05 kWh (216V) — Honda e:HEV IPU';
      if (/cr-v|accord|civic|step wgn/i.test(model)) return 'Lithium-ion 1.06 kWh (260V) — Honda e:HEV IPU';
      return 'Lithium-ion ± 1.06 kWh — Honda e:HEV';
    }
    if (brand === 'NISSAN') {
      if (/kicks/i.test(model)) return 'Lithium-ion 1.57 kWh (Gen 1) / 2.06 kWh (Gen 2, 346V) — Series Hybrid e-Power';
      if (/serena/i.test(model)) return 'Lithium-ion 1.77 kWh (346V) — Series Hybrid e-Power';
      if (/x-trail/i.test(model)) return 'Lithium-ion 2.13 kWh (346V) — Series Hybrid e-Power e-4ORCE';
      return 'Lithium-ion 1.57 – 2.13 kWh — Nissan e-Power';
    }
    if (brand === 'SUZUKI') {
      return 'Lithium-ion 12V 6Ah / 10Ah (0.12 kWh — Sistem Mild Hybrid SHVS, Pendingin Udara)';
    }
    if (brand === 'HYUNDAI' || brand === 'KIA') {
      if (/palisade/i.test(model)) return 'Lithium-ion Polymer 1.65 kWh (300V) — 2.5T Hybrid';
      return 'Lithium-ion Polymer 1.49 kWh (270V) — Parallel Hybrid';
    }
    if (brand === 'MITSUBISHI') {
      if (/outlander/i.test(model)) return 'Lithium-ion 13.8 kWh (300V) — PHEV Twin Motor 4WD';
      if (/xpander/i.test(model)) return 'Lithium-ion 1.1 kWh — Mitsubishi e:MOTION HEV';
    }
    if (brand === 'MAZDA') {
      if (/cx-60|cx-80/i.test(model)) return 'Lithium-ion (NMC) 17.8 kWh (355V) — e-Skyactiv PHEV (Pendingin Cairan)';
    }
    if (brand === 'WULING') {
      if (/almaz/i.test(model)) return 'Lithium-ion (Ternary) 1.8 kWh (355V) — Wuling Hybrid DHT';
      if (/darion/i.test(model)) return 'LFP 20.5 kWh — Wuling PHEV (Pendingin Cairan)';
    }
    if (brand === 'BYD') {
      if (/m6 dm-i|sealion 6/i.test(model)) return 'BYD Blade LFP 18.3 kWh — DM-i PHEV (Pendingin Cairan)';
    }
    if (brand === 'CHERY') {
      if (/tiggo 9/i.test(model)) return 'LFP 34.4 kWh — Chery Super Hybrid (CSH) PHEV (Pendingin Cairan)';
      if (/tiggo 8 csh|jaecoo j7/i.test(model)) return 'LFP 18.3 kWh — Chery Super Hybrid (CSH / SHS) PHEV (Pendingin Cairan)';
      if (/jaecoo j8/i.test(model)) return 'LFP 34.4 kWh — Jaecoo J8 SHS PHEV (Pendingin Cairan)';
      if (/tiggo cross/i.test(model)) return 'LFP 1.83 kWh — Chery Super Hybrid (CSH) HEV';
    }
    if (brand === 'GWM') {
      if (/haval h6/i.test(model)) return 'Lithium-ion (NMC) 1.69 kWh — HEV DHT';
      if (/jolion/i.test(model)) return 'Lithium-ion (NMC) 1.6 kWh — HEV DHT';
      if (/tank 300/i.test(model)) return 'Lithium-ion (NMC) 1.76 kWh (HEV) / 37.1 kWh (Hi4-T PHEV)';
      if (/tank 500/i.test(model)) return 'Lithium-ion (NMC) 1.76 kWh (HEV) / 37.1 kWh (Hi4-T PHEV)';
    }
    if (brand === 'GEELY') {
      if (/starray/i.test(model)) return 'LFP 18.4 kWh — Geely NordThor EM-i PHEV (Pendingin Cairan)';
    }
    if (brand === 'MG') {
      if (/mg 3|zs hybrid/i.test(model)) return 'Lithium-ion (NMC) 1.83 kWh (350V) — SAIC Hybrid+';
      if (/vs hev/i.test(model)) return 'Lithium-ion 2.13 kWh — MG VS HEV';
      if (/hs phev/i.test(model)) return 'Lithium-ion (NMC) 16.6 kWh (Gen 1) / 24.7 kWh (Gen 2) — PHEV';
    }
    if (brand === 'DFSK') {
      if (/e5 plus/i.test(model)) return 'LFP 18.4 kWh / 25.0 kWh — DE-i PHEV (Pendingin Cairan)';
    }
    if (brand === 'BAIC') {
      if (/bj30/i.test(model)) return 'Lithium-ion (NMC) 1.67 kWh — Magic Core HEV';
    }
    if (brand === 'BMW') {
      if (/530e/i.test(model)) return 'Lithium-ion (NMC) 12.0 kWh (G30) / 19.4 kWh (G60) — eDrive PHEV';
      if (/i8/i.test(model)) return 'Lithium-ion (NMC) 7.1 kWh (2014–2017) / 11.6 kWh (2018–2020) — eDrive PHEV';
      if (/xm/i.test(model)) return 'Lithium-ion (NMC) 29.5 kWh (25.7 kWh usable, 317V) — M Hybrid PHEV';
    }
    if (brand === 'JEEP') {
      if (/4xe|wrangler/i.test(model)) return 'Lithium-ion (NMC) 17.3 kWh (400V) — Jeep 4xe PHEV (Pendingin Cairan)';
    }
    if (brand === 'VOLVO') {
      if (/xc40/i.test(model)) return 'Lithium-ion 48V (0.5 kWh MHEV) / 10.7 kWh (T5 Recharge PHEV)';
      return 'Lithium-ion 48V (0.5 kWh B5/B6 MHEV) / 18.8 kWh NMC (T8 Recharge PHEV, 400V)';
    }
    return 'Lithium-ion / Ni-MH High-Voltage Hybrid Battery (Cek kapasitas sesuai varian)';
  }

  // ── LISTRIK (BEV) ─────────────────────────────────────────────────────────
  if (brand === 'BYD') {
    if (/atto 1/i.test(model)) return 'BYD Blade LFP 30.08 kWh (Dynamic) / 38.88 kWh (Premium) — 400V, Pendingin Cairan';
    if (/atto 2/i.test(model)) return 'BYD Blade LFP 45.1 kWh / 51.1 kWh — e-Platform 3.0, Pendingin Cairan';
    if (/atto 3/i.test(model)) return 'BYD Blade LFP 49.92 kWh (Standard) / 60.48 kWh (Extended) — 400V, Pendingin Cairan';
    if (/dolphin/i.test(model)) return 'BYD Blade LFP 44.9 kWh (Dynamic) / 60.48 kWh (Premium) — 400V, Pendingin Cairan';
    if (/m6/i.test(model)) return 'BYD Blade LFP 55.4 kWh (Standard) / 71.8 kWh (Superior) — 400V, Pendingin Cairan';
    if (/seal\b/i.test(model)) return 'BYD Blade LFP 61.44 kWh (Dynamic) / 82.56 kWh (Premium & Performance) — 400V, Pendingin Cairan';
    if (/sealion 7/i.test(model)) return 'BYD Blade LFP 82.56 kWh — e-Platform 3.0 Evo, Pendingin Cairan';
    if (/denza d9/i.test(model)) return 'BYD Blade LFP 103.36 kWh — 800V/Dual-Gun Fast Charge, Pendingin Cairan';
    return 'BYD Blade LFP — e-Platform 3.0 (Pendingin Cairan)';
  }
  if (brand === 'HYUNDAI') {
    if (/ioniq 5 n/i.test(model)) return 'Lithium-ion (NMC) 84.0 kWh — Platform E-GMP 800V, Pendingin Cairan (Low-Conductivity)';
    if (/ioniq 5/i.test(model)) {
      if (/standard|prime/i.test(model)) return 'Lithium-ion (NMC) 58.0 kWh — Platform E-GMP 800V, Pendingin Cairan';
      if (/long range|signature/i.test(model)) return 'Lithium-ion (NMC) 72.6 kWh (2022–2024) / 84.0 kWh (2025+) — Platform E-GMP 800V';
      return 'Lithium-ion (NMC) 58.0 kWh (SR) / 72.6 kWh (LR) — Platform E-GMP 800V, Pendingin Cairan';
    }
    if (/ioniq 6/i.test(model)) return 'Lithium-ion (NMC) 77.4 kWh — Platform E-GMP 800V, Pendingin Cairan';
    if (/ioniq\b/i.test(model)) return 'Lithium-ion Polymer (NMC) 38.3 kWh (319.4V) — Pendingin Cairan';
    if (/kona/i.test(model)) return 'Lithium-ion (NMC) 39.2 kWh (Gen 1) / 48.9 kWh SR & 66.0 kWh LR (SX2 2024+ HLI Indonesia) — 400V';
  }
  if (brand === 'KIA') {
    if (/ev6/i.test(model)) return 'Lithium-ion (NMC) 77.4 kWh — Platform E-GMP 800V, Pendingin Cairan';
    if (/ev9/i.test(model)) return 'Lithium-ion (NMC) 99.8 kWh — Platform E-GMP 800V, Pendingin Cairan';
    if (/ev3/i.test(model)) return 'Lithium-ion (NMC) 58.3 kWh (SR) / 81.4 kWh (LR) — Platform E-GMP 400V';
    if (/ev5/i.test(model)) return 'LFP (BYD Blade) 64.2 kWh (SR) / 88.1 kWh (LR) — Platform E-GMP 400V';
  }
  if (brand === 'WULING') {
    if (/air ev/i.test(model)) return 'LFP (Lithium Ferro-Phosphate) 17.3 kWh (Lite/SR) / 26.7 kWh (LR) — IP67';
    if (/binguo/i.test(model)) return 'LFP 31.9 kWh (333 km) / 37.9 kWh (410 km) — IP67, Pendingin Cairan';
    if (/cloud/i.test(model)) return 'LFP 50.6 kWh (460 km CLTC) — IP67, Pendingin Cairan';
    if (/darion/i.test(model)) return 'LFP 69.2 kWh — Wuling MAGIC Battery, Pendingin Cairan';
  }
  if (brand === 'CHERY') {
    if (/omoda e5|c5 ev/i.test(model)) return 'LFP (BYD Blade) 61.06 kWh — 400V, IP68, Pendingin Cairan';
    if (/j6/i.test(model)) return 'LFP 65.69 kWh (RWD) / 69.77 kWh (iWD) — IP68, Pendingin Cairan';
    if (/jaecoo j5/i.test(model)) return 'LFP 60.9 kWh — 400V, Pendingin Cairan';
    if (/qq3|chery q/i.test(model)) return 'LFP 30.0 – 40.0 kWh — City EV';
  }
  if (brand === 'AION') {
    if (/y plus/i.test(model)) return 'LFP (GAC Magazine Battery) 50.66 kWh (Exclusive) / 63.2 kWh (Premium) — Pendingin Cairan';
    if (/v plus|aion v/i.test(model)) return 'LFP (GAC Magazine Battery) 64.5 kWh / 75.3 kWh — 400V, Pendingin Cairan';
    if (/s plus/i.test(model)) return 'LFP 58.8 kWh / NMC 69.9 kWh (GAC Magazine Battery) — Pendingin Cairan';
    if (/lx plus/i.test(model)) return 'NMC 93.3 kWh / 144.4 kWh — GAC Magazine Battery, Pendingin Cairan';
    if (/hyptec ht/i.test(model)) return 'LFP (GAC Magazine Battery) 83.0 kWh — 800V/400V Fast Charge, Pendingin Cairan';
    if (/ut/i.test(model)) return 'LFP (GAC Magazine Battery) 44.1 kWh (Standard) / 60.0 kWh (Premium)';
  }
  if (brand === 'ALETRA') {
    if (/short range/i.test(model)) return 'LFP 50.4 kWh (415 km CLTC) — Short Blade Bulletproof Battery, Pendingin Cairan';
    return 'LFP 64.7 kWh (540 km CLTC) — Short Blade Bulletproof Battery, Pendingin Cairan';
  }
  if (brand === 'BMW') {
    if (/i4/i.test(model)) return 'Lithium-ion (NMC) 83.9 kWh (80.7 kWh usable) — BMW 5th Gen eDrive 400V';
    if (/i5/i.test(model)) return 'Lithium-ion (NMC) 84.4 kWh (81.2 kWh usable) — BMW 5th Gen eDrive 400V';
    if (/i7/i.test(model)) return 'Lithium-ion (NMC) 105.7 kWh (101.7 kWh usable) — BMW 5th Gen eDrive 400V';
    if (/ix1/i.test(model)) return 'Lithium-ion (NMC) 66.5 kWh (64.7 kWh usable) — BMW 5th Gen eDrive 400V';
    if (/ix3/i.test(model)) return 'Lithium-ion (NMC) 80.0 kWh (73.8 kWh usable) — BMW 5th Gen eDrive 400V';
    if (/ix\b/i.test(model)) return 'Lithium-ion (NMC) 76.6 kWh (xDrive40) / 111.5 kWh (xDrive50 & M60) — BMW 5th Gen eDrive';
  }
  if (brand === 'MERCEDES') {
    if (/eqa|eqb/i.test(model)) return 'Lithium-ion (NMC) 66.5 kWh (70.5 kWh 250+) — 400V, Pendingin Cairan';
    if (/eqe/i.test(model)) return 'Lithium-ion (NMC) 90.6 kWh — Platform EVA2 400V, Pendingin Cairan';
    if (/eqs/i.test(model)) return 'Lithium-ion (NMC) 107.8 kWh (118 kWh 2025+) — Platform EVA2 400V, Pendingin Cairan';
    if (/g 580/i.test(model)) return 'Lithium-ion (NMC) 116.0 kWh — Dual-Deck Armored Pack 400V, Pendingin Cairan';
  }
  if (brand === 'MG') {
    if (/4 ev/i.test(model)) return 'LFP 51.0 kWh (SR) / NMC 64.0 kWh (LR / Trophy) — Rubik Cube Battery, Pendingin Cairan';
    if (/zs ev/i.test(model)) return 'LFP 50.3 kWh — 400V, Pendingin Cairan';
    if (/cyberster/i.test(model)) return 'Lithium-ion (NMC) 77.0 kWh — Ultra-Thin 110mm Pack, Pendingin Cairan';
    if (/maxus 9|maxus ev/i.test(model)) return 'Lithium-ion (NMC) 90.0 kWh — 400V, Pendingin Cairan';
    if (/s5 ev/i.test(model)) return 'LFP 49.1 kWh / 62.2 kWh — MSP Platform, Pendingin Cairan';
  }
  if (brand === 'MINI') {
    return 'Lithium-ion (NMC) 32.6 kWh (Gen 1 F56) / 40.7 kWh (Cooper E) & 54.2 kWh (Cooper SE J01)';
  }
  if (brand === 'TOYOTA') {
    if (/bz4x/i.test(model)) return 'Lithium-ion (NMC) 71.4 kWh (FWD) / 72.8 kWh (AWD) — 355V, Pendingin Cairan';
    if (/hilux rangga ev/i.test(model)) return 'LFP ± 50 – 60 kWh (Commercial EV Pack — Pendingin Cairan)';
    if (/urban cruiser/i.test(model)) return 'LFP 49.0 kWh (FWD) / 61.0 kWh (FWD/AWD) — Pendingin Cairan';
  }
  if (brand === 'SUBARU') {
    return 'Lithium-ion (NMC) 71.4 kWh / 72.8 kWh — Platform e-Subaru Global (≡ Toyota bZ4X), Pendingin Cairan';
  }
  if (brand === 'SUZUKI') {
    if (/e vitara/i.test(model)) return 'LFP (BYD Blade) 49.0 kWh (FWD) / 61.0 kWh (FWD/ALLGRIP-e) — Pendingin Cairan';
  }
  if (brand === 'HONDA') {
    if (/e:n1/i.test(model)) return 'Lithium-ion (NMC) 68.8 kWh — Platform e:N Architecture F, Pendingin Cairan';
  }
  if (brand === 'GEELY') {
    if (/ex5/i.test(model)) return 'LFP (Aegis Short Blade) 60.22 kWh — Platform GEA, Pendingin Cairan';
    if (/ex2/i.test(model)) return 'LFP 30.12 kWh / 40.16 kWh — Platform GEA, Pendingin Cairan';
    if (/zeekr 009/i.test(model)) return 'Lithium-ion (CATL Qilin NMC) 116.0 kWh / 140.0 kWh — Platform SEA 800V';
    if (/zeekr 7x/i.test(model)) return 'LFP (Golden Brick) 75.0 kWh / NMC (Qilin) 100.0 kWh — Platform SEA 800V';
  }
  if (brand === 'GWM') {
    if (/ora 03/i.test(model)) return 'LFP 47.8 kWh (400 Pro) / NMC 63.1 kWh (500 Ultra) — Pendingin Cairan';
    if (/ora 5/i.test(model)) return 'LFP 50.0 – 63.0 kWh — Pendingin Cairan';
  }
  if (brand === 'DFSK') {
    if (/seres e1/i.test(model)) return 'LFP 13.8 kWh (Type B, 180 km) / 16.8 kWh (Type L, 220 km) — IP67';
    if (/seres 3/i.test(model)) return 'LFP 53.6 kWh — 400V, Pendingin Cairan';
    if (/seres 7/i.test(model)) return 'NMC 40.0 kWh (EREV) / 80.0 kWh (BEV) — Pendingin Cairan';
    if (/gelora e/i.test(model)) return 'LFP 42.0 kWh (300 km NEDC) — IP67, Commercial EV';
    if (/glory e3/i.test(model)) return 'LFP 53.6 kWh — 400V, Pendingin Cairan';
    if (/mini ev/i.test(model)) return 'LFP 13.8 kWh / 17.3 kWh — City EV';
  }
  if (brand === 'NETA') {
    if (/v-ii/i.test(model)) return 'LFP (Gotion) 36.1 kWh (401 km CLTC) — HEPT 3.0 Thermal Management';
    if (/neta x/i.test(model)) return 'LFP 63.56 kWh (480 km NEDC) — HEPT 3.0 Pendingin Cairan';
    if (/neta s|neta gt/i.test(model)) return 'LFP 64.5 kWh / NMC 78.0 – 91.0 kWh — Pendingin Cairan';
  }
  if (brand === 'VINFAST') {
    if (/vf 3/i.test(model)) return 'LFP 18.64 kWh (215 km NEDC) — IP67';
    if (/vf 5/i.test(model)) return 'LFP 29.6 kWh (Indonesia) / 37.23 kWh — Pendingin Cairan';
    if (/vf e34/i.test(model)) return 'LFP 41.9 kWh (318.6 km NEDC) — Pendingin Cairan';
    if (/vf 6/i.test(model)) return 'LFP 59.6 kWh — 400V, Pendingin Cairan';
    if (/vf 7/i.test(model)) return 'LFP / NMC 75.3 kWh (Eco/Plus) — 400V, Pendingin Cairan';
    if (/vf mpv 7/i.test(model)) return 'LFP 60.0 – 75.0 kWh — Commercial/MPV EV';
    return 'LFP High-Voltage Battery Pack (VinFast EV — Cek varian spesifik)';
  }
  if (brand === 'VOLKSWAGEN') {
    if (/id\. buzz/i.test(model)) return 'Lithium-ion (NMC) 82.0 kWh (77 kWh usable SWB) / 91.0 kWh (86 kWh usable LWB) — Platform MEB 400V';
  }
  if (brand === 'VOLVO') {
    if (/ex30/i.test(model)) return 'LFP 51.0 kWh (SR) / NMC 69.0 kWh (Extended Range & Twin Motor) — Platform SEA';
    if (/ex40|ec40/i.test(model)) return 'Lithium-ion (NMC) 69.0 kWh (Single Motor) / 82.0 kWh (Extended / Twin Motor) — Platform CMA';
    if (/ex90/i.test(model)) return 'Lithium-ion (NMC) 111.0 kWh (107 kWh usable) — Platform SPA2 400V';
    if (/es90/i.test(model)) return 'Lithium-ion (NMC) 92.0 kWh / 106.0 kWh — Platform SPA2 800V';
  }
  if (brand === 'XPENG') {
    if (/g6/i.test(model)) return 'LFP 66.0 kWh (SR) / NMC 87.5 kWh (LR & AWD) — Platform SEPA 2.0 800V SiC';
    if (/x9/i.test(model)) return 'LFP 84.5 kWh (SR) / NMC 101.5 kWh (LR & AWD) — Platform SEPA 2.0 800V SiC';
  }
  if (brand === 'MAXUS') {
    if (/mifa 7/i.test(model)) return 'Lithium-ion (NMC) 90.0 kWh — 400V, Pendingin Cairan';
    if (/mifa 9/i.test(model)) return 'Lithium-ion (NMC) 90.0 kWh — 400V, Pendingin Cairan';
  }
  if (brand === 'CHANGAN') {
    if (/deepal s05/i.test(model)) return 'LFP (CATL) 56.12 kWh — 3C Fast Charge, Pendingin Cairan';
    if (/deepal s07/i.test(model)) return 'LFP 68.8 kWh / NMC 79.97 kWh — Pendingin Cairan';
    if (/lumin/i.test(model)) return 'LFP 17.65 kWh / 27.99 kWh — City EV';
    if (/nevo q05/i.test(model)) return 'LFP 56.0 kWh — Pendingin Cairan';
  }
  if (brand === 'LEAPMOTOR') {
    if (/b10/i.test(model)) return 'LFP 56.2 kWh / 67.1 kWh — Platform LEAP 3.5 CTC, Pendingin Cairan';
    if (/c10/i.test(model)) return 'LFP 69.9 kWh — Platform LEAP 3.0 CTC, Pendingin Cairan';
  }
  if (brand === 'HONGQI') {
    if (/e-hs9/i.test(model)) return 'Lithium-ion (NMC) 84.0 kWh / 99.0 kWh / 120.0 kWh — Pendingin Cairan';
    if (/e-qm5/i.test(model)) return 'LFP 54.0 kWh / 72.0 kWh — Pendingin Cairan';
    if (/eh7|ehs7/i.test(model)) return 'LFP 85.0 kWh / NMC 111.0 kWh — 800V, Pendingin Cairan';
  }
  if (brand === 'SMART') {
    if (/#3/i.test(model)) return 'LFP 49.0 kWh (Pro) / NMC 66.0 kWh (Premium & Brabus) — Platform SEA';
    if (/#5/i.test(model)) return 'LFP 76.0 kWh / NMC 100.0 kWh — Platform SEA 800V';
    return 'LFP 49.0 kWh / NMC 66.0 kWh — Platform SEA (Geely-Mercedes JV)';
  }
  if (brand === 'RENAULT') {
    if (/megane/i.test(model)) return 'Lithium-ion (NMC) 60.0 kWh — Platform CMF-EV 400V, Pendingin Cairan';
    if (/zoe/i.test(model)) return 'Lithium-ion (NMC) 52.0 kWh (ZE50) — Pendingin Udara';
    if (/twizy/i.test(model)) return 'Lithium-ion 6.1 kWh (58V) — Quadricycle EV';
  }
  if (brand === 'POLYTRON') {
    return 'LFP 51.9 kWh (402 km CLTC) — Polytron G3/G3+ (Opsi Beli atau Sewa Baterai)';
  }
  if (brand === 'ICAR') {
    return 'LFP 59.93 kWh (RWD) / NMC 81.76 kWh (iWD) — Chery iCAR V23, Pendingin Cairan';
  }
  if (brand === 'LEPAS') {
    return 'LFP 55.0 – 70.0 kWh — Lepas EV Platform (Chery Group)';
  }

  return 'Lithium-ion / LFP High-Voltage Traction Battery (Cek kapasitas kWh per varian)';
}

function getCoolantAftermarket(r) {
  const brand = (r.merek || '').toUpperCase().trim();
  const bev   = isBEV(r.bahan_bakar);

  if (bev) {
    if (brand === 'HYUNDAI' || brand === 'KIA') {
      return 'WAJIB Hyundai/Kia Genuine Low-Conductivity EV Coolant (BSC-2 Biru) — dilarang menggunakan coolant ICE konvensional';
    }
    return 'Gunakan Genuine OEM EV Low-Conductivity Coolant sesuai pabrikan (atau Valvoline/Prestone EV Coolant khusus baterai HV)';
  }
  if (['TOYOTA','DAIHATSU','LEXUS'].includes(brand)) {
    return 'Toyota Genuine SLLC Pink (Pre-Mixed), Aisin SLLC Pink (P-OAT), Zerex Asian Vehicle Red/Pink, Prestone Asian Red/Pink';
  }
  if (['HONDA','MITSUBISHI','SUZUKI','NISSAN','DATSUN','SUBARU'].includes(brand)) {
    return 'OEM Genuine Blue/Green P-OAT (Honda Type 2 / Nissan L255N / Suzuki SLLC), Aisin SLLC Blue, Zerex Asian Vehicle Blue, Prestone Asian Blue';
  }
  if (brand === 'MAZDA') {
    return 'Mazda Genuine FL22 Green (55/45), Zerex Asian Vehicle Green, Prestone Asian Green (P-OAT)';
  }
  if (['BMW','MINI','MERCEDES','VOLKSWAGEN','AUDI','VOLVO','PEUGEOT','RENAULT'].includes(brand)) {
    return 'OEM Genuine Coolant (BMW HT-12 / MB 325.6 / VW G12evo / Volvo VCS), Pentosin Pentofrost E/NF, Febi Bilstein G12evo/G40, Zerex G40/G48';
  }
  if (['HYUNDAI','KIA'].includes(brand)) {
    return 'Hyundai/Kia Genuine Pink/Green P-OAT, Zerex Asian Vehicle Pink/Green, Prestone Asian Pink/Green';
  }
  if (['CHEVROLET','OPEL','FORD','JEEP'].includes(brand)) {
    return 'ACDelco Dex-Cool / Ford Motorcraft Yellow (VC-13-G) / Mopar OAT Purple, Prestone Dex-Cool OAT, Zerex Dex-Cool';
  }
  return 'OEM Genuine OAT/P-OAT Pre-Mixed 50/50, Prestone Extended Life OAT, Zerex Asian/OAT, Valvoline MaxLife Coolant';
}

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Perbaiki klasifikasi bahan_bakar untuk model Hybrid yang sebelumnya salah label
    const hybridFixes = [
      "UPDATE kendaraan SET bahan_bakar = $1 WHERE id IN (6690, 6341, 6343, 6345, 6548, 6634, 6635, 6638, 6698, 7618)",
    ];
    for (const q of hybridFixes) {
      const res = await client.query(q, [FUEL_HYBRID]);
      console.log('Fixed misclassified Hybrid rows:', res.rowCount);
    }

    // BAIC X55 II di Indonesia adalah Bensin 1.5L Turbo (bukan BEV)
    const x55Res = await client.query(
      `UPDATE kendaraan
       SET bahan_bakar = $1,
           kode_mesin = 'Magic-Core A156T2H 1.5L 4-Silinder Turbo VGT (185 HP / 305 Nm)',
           kapasitas_cc = '1498 cc',
           tipe_transmisi = 'DCT',
           detail_transmisi = '7-speed Dual Clutch Transmission (Wet DCT)',
           viskositas_oli = '0W-20 / 5W-30 Full Synthetic',
           standar_oli = 'API SP / ILSAC GF-6A / ACEA C5',
           kapasitas_oli = '4.2 L'
       WHERE id = 7620 AND merek = 'BAIC' AND model ILIKE '%X55 II%'`,
      [FUEL_BENSIN]
    );
    console.log('Fixed BAIC X55 II (ICE 1.5T):', x55Res.rowCount);

    // 2. Fetch seluruh data kendaraan dan update tipe_coolant, kapasitas_coolant, baterai_traksi
    const { rows } = await client.query('SELECT * FROM kendaraan ORDER BY id');
    console.log(`Updating coolant & traction battery for ${rows.length} vehicles...`);

    let updated = 0;
    for (const r of rows) {
      const { tipe_coolant, kapasitas_coolant } = getCoolantSpec(r);
      const baterai_traksi = getTractionBatterySpec(r);

      let rek = r.rekomendasi_aftermarket || '';
      if (!/<strong>Coolant:<\/strong>/i.test(rek)) {
        const coolantRek = `<div class="rek-item"><strong>Coolant:</strong> ${getCoolantAftermarket(r)}</div>`;
        rek = rek ? (rek + coolantRek) : coolantRek;
      }

      await client.query(
        `UPDATE kendaraan
         SET tipe_coolant = $1,
             kapasitas_coolant = $2,
             baterai_traksi = $3,
             rekomendasi_aftermarket = $4,
             updated_at = NOW()
         WHERE id = $5`,
        [tipe_coolant, kapasitas_coolant, baterai_traksi, rek, r.id]
      );
      updated++;
    }

    await client.query('COMMIT');
    console.log(`✅ Selesai memperbarui ${updated} kendaraan!`);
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
