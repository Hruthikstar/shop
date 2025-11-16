// Usage: node scripts/import-excel.js "C:\\path\\to\\file.xlsx"
// Generates TS data files under src/data/
import fs from 'fs'
import path from 'path'
import xlsx from 'xlsx'

const input = process.argv[2]
if (!input) {
  console.error('Provide path to Excel file')
  process.exit(1)
}
const workbook = xlsx.readFile(input)

function writeFile(relPath, content) {
  const outPath = path.resolve(process.cwd(), relPath)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, content, 'utf8')
}

// Sheet1: expects columns: PRODUCT NAME, 100g
if (workbook.SheetNames.length >= 1) {
  const sheet1 = workbook.Sheets[workbook.SheetNames[0]]
  // Read as arrays so we can find the real header row (some files have blank rows first)
  const rows = xlsx.utils.sheet_to_json(sheet1, { header: 1, defval: '' })
  const norm = (s) => String(s || '').trim().toLowerCase()
  // find header row index that contains both "product name" and a 100g-like column
  const is100g = (s) => {
    const n = norm(s)
    return n === '100g' || n === '100 g' || n === '100gm' || n === '100 gm' || /\b100\s*g\b/.test(n)
  }
  let headerIdx = rows.findIndex(r => r.some(c => norm(c) === 'product name') && r.some(c => is100g(c)))
  if (headerIdx < 0) headerIdx = 0
  const headerRow = rows[headerIdx]
  const nameIdx = headerRow.findIndex(c => norm(c) === 'product name')
  const g100Idx = headerRow.findIndex(c => is100g(c))
  const data = []
  for (let i = headerIdx + 1; i < rows.length; i++) {
    const r = rows[i]
    const name = String(r[nameIdx] ?? '').trim()
    const basePrice = Number(String(r[g100Idx] ?? '').toString().replace(/[^0-9.]/g,''))
    if (!name || !isFinite(basePrice) || basePrice <= 0) continue
    data.push({ name, basePrice: Math.round(basePrice) })
  }
  const ts = `// Auto-generated from ${path.basename(input)} Sheet1\n` +
`import DatesImg from '@/assets/dates.jpg'\n` +
`export interface ExcelDateProduct { id: number; name: string; basePrice: number; description: string; image: string }\n` +
`export const datesProducts: ExcelDateProduct[] = [\n` +
  data.map((d, i) => `  { id: ${i+1}, name: ${JSON.stringify(d.name)}, basePrice: ${d.basePrice}, description: 'Imported', image: DatesImg },`).join('\n') +
`\n] as const\n`
  writeFile('src/data/datesFromExcel.ts', ts)
  console.log('Wrote src/data/datesFromExcel.ts with', data.length, 'items')
}

// Sheet2: expects columns: PARTICULARS, PCS RATE, GRAM
if (workbook.SheetNames.length >= 2) {
  const sheet2 = workbook.Sheets[workbook.SheetNames[1]]
  const rows2 = xlsx.utils.sheet_to_json(sheet2, { header: 1, defval: '' })
  const norm = (s) => String(s || '').trim().toLowerCase()
  // detect header row
  const hasCols = (r) => r.some(c => norm(c) === 'particulars') && r.some(c => norm(c) === 'pcs rate') && r.some(c => norm(c).startsWith('gram'))
  let headerIdx2 = rows2.findIndex(hasCols)
  if (headerIdx2 < 0) headerIdx2 = 0
  const headerRow2 = rows2[headerIdx2]
  const nameIdx2 = headerRow2.findIndex(c => norm(c) === 'particulars')
  const rateIdx2 = headerRow2.findIndex(c => norm(c) === 'pcs rate')
  const gramIdx2 = headerRow2.findIndex(c => norm(c).startsWith('gram'))
  const data2 = []
  for (let i = headerIdx2 + 1; i < rows2.length; i++) {
    const r = rows2[i]
    const name = String(r[nameIdx2] ?? '').trim()
    const rate = Number(String(r[rateIdx2] ?? '').replace(/[^0-9.]/g,''))
    const gramsCell = String(r[gramIdx2] ?? '').trim()
    const grams = Number(gramsCell.replace(/[^0-9.]/g,''))
    if (!name || !isFinite(rate) || rate <= 0 || !isFinite(grams) || grams <= 0) continue
    const basePer100 = Math.round((rate / grams) * 100)
    data2.push({ name, pcsRate: rate, grams, basePer100 })
  }
  const ts2 = `// Auto-generated from ${path.basename(input)} Sheet2\n` +
`export interface ExcelKunafaProduct { id: number; name: string; grams: number; pcsRate: number; basePer100: number }\n` +
`export const kunafaProducts: ExcelKunafaProduct[] = [\n` +
  data2.map((d, i) => `  { id: ${i+1}, name: ${JSON.stringify(d.name)}, grams: ${d.grams}, pcsRate: ${d.pcsRate}, basePer100: ${d.basePer100} },`).join('\n') +
`\n] as const\n`
  writeFile('src/data/kunafaFromExcel.ts', ts2)
  console.log('Wrote src/data/kunafaFromExcel.ts with', data2.length, 'items')
}
