'use strict';
const readXlsxFile = require('read-excel-file/node');
const path = require('path');

const excelPath = path.join('C:', 'Users', 'snwd', 'Documents', '2026', 'KERJAAN PSD', 'DATA KENDARAAN LENGKAP 2026.xlsx');

async function main() {
  try {
    const sheets = await readXlsxFile.readSheetNames(excelPath);
    console.log('Sheet(s) tersedia:', sheets);

    for (const sheetName of sheets) {
      const rows = await readXlsxFile(excelPath, { sheet: sheetName });
      console.log(`\n==== Sheet: ${sheetName} ====`);
      console.log(`Total row data: ${rows.length}`);

      if (rows.length > 0) {
        const headers = rows[0];
        console.log('Kolom:', headers.map(h => `"${h}"`).join(', '));
        console.log('\nSample 3 baris pertama:');
        rows.slice(1, 4).forEach((r, i) => {
          console.log(`  ${i + 1}.`, JSON.stringify(r));
        });
      }
    }
  } catch (e) {
    console.error('Error baca Excel:', e.message);
    process.exit(1);
  }
}

main();
