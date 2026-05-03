import fs from 'fs';
import path from 'path';

function resolvePath(relativePath: string) {
  return path.resolve(process.cwd(), relativePath);
}

export function loadJsonData<T = any>(relativePath: string) {
  const p = resolvePath(relativePath);
  const raw = fs.readFileSync(p, 'utf-8');
  return JSON.parse(raw) as T;
}

// Simple CSV parser (supports quoted fields)
function parseCsv(raw: string) {
  const rows: string[][] = [];
  let cur: string[] = [];
  let val = '';
  let inQuotes = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inQuotes) {
      if (ch === '"') {
        if (raw[i + 1] === '"') {
          val += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        val += ch;
      }
    } else {
      if (ch === ',') {
        cur.push(val);
        val = '';
      } else if (ch === '\n' || ch === '\r') {
        // handle CRLF
        if (val !== '' || cur.length > 0) {
          cur.push(val);
          rows.push(cur);
          cur = [];
          val = '';
        }
        // skip next LF if CRLF
        if (ch === '\r' && raw[i + 1] === '\n') i++;
      } else if (ch === '"') {
        inQuotes = true;
      } else {
        val += ch;
      }
    }
  }
  if (inQuotes) throw new Error('CSV parse error: unmatched quote');
  if (val !== '' || cur.length > 0) {
    cur.push(val);
    rows.push(cur);
  }
  return rows;
}

export function loadCsvData<T = any>(relativePath: string) {
  const p = resolvePath(relativePath);
  const raw = fs.readFileSync(p, 'utf-8');
  const rows = parseCsv(raw);
  if (rows.length === 0) return [] as T[];
  const headers = rows[0];
  const out: any[] = [];
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const obj: any = {};
    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j] ?? '';
    }
    out.push(obj);
  }
  return out as T[];
}

export function loadUsers() {
  // prefer JSON, fall back to CSV
  const jsonPath = './tests/data/users.json';
  const csvPath = './tests/data/users.csv';
  const xlsxPath = './tests/data/users.xlsx';
  if (fs.existsSync(resolvePath(jsonPath))) {
    return loadJsonData(jsonPath);
  }
  if (fs.existsSync(resolvePath(xlsxPath))) {
    // try to parse xlsx if present
    try {
      // require dynamically so this only fails if called and xlsx missing
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const xlsx = require('xlsx');
      const wb = xlsx.readFile(resolvePath(xlsxPath));
      const sheetName = wb.SheetNames[0];
      const sheet = wb.Sheets[sheetName];
      const data = xlsx.utils.sheet_to_json(sheet, { defval: '' });
      return data;
    } catch (err) {
      // fallback to CSV if xlsx parse fails
      if (fs.existsSync(resolvePath(csvPath))) return loadCsvData(csvPath);
      throw err;
    }
  }
  if (fs.existsSync(resolvePath(csvPath))) {
    return loadCsvData(csvPath);
  }
  return [];
}
