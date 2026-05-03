const fs = require('fs');
const path = require('path');
try {
  const xlsx = require('xlsx');
  const csvPath = path.resolve(process.cwd(), 'tests/data/users.csv');
  const xlsxPath = path.resolve(process.cwd(), 'tests/data/users.xlsx');
  if (!fs.existsSync(csvPath)) {
    console.error('CSV file not found:', csvPath);
    process.exit(1);
  }
  const raw = fs.readFileSync(csvPath, 'utf8');
  const rows = raw.trim().split(/\r?\n/).map(r => r.split(','));
  const headers = rows[0];
  const data = rows.slice(1).map(r => {
    const obj = {};
    for (let i = 0; i < headers.length; i++) obj[headers[i]] = r[i] || '';
    return obj;
  });
  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(data);
  xlsx.utils.book_append_sheet(wb, ws, 'users');
  xlsx.writeFile(wb, xlsxPath);
  console.log('Wrote', xlsxPath);
} catch (err) {
  console.error('Please install the `xlsx` package (npm i xlsx) to run this script.');
  console.error(err);
  process.exit(1);
}
