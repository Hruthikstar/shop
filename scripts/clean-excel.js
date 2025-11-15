// Usage: node scripts/clean-excel.js "C:\\path\\to\\file.xlsx" "D:\\project_001\\nuts-shop-website\\data.cleaned.xlsx"
import fs from 'fs'
import path from 'path'
import xlsx from 'xlsx'

const input = process.argv[2]
const output = process.argv[3] || path.resolve(process.cwd(), 'data.cleaned.xlsx')
if (!input) {
  console.error('Provide path to Excel file')
  process.exit(1)
}
const wb = xlsx.readFile(input)

function findHeaderRow(rows, markers) {
  const norm = s => String(s||'').trim().toLowerCase()
  return rows.findIndex(r => markers.every(m => r.some(c => norm(c) === norm(m))))
}

function cleanSheet1(sheet) {
  const rows = xlsx.utils.sheet_to_json(sheet, { header: 1, defval: '' })
  const headerIdx = rows.findIndex(r => r.some(c => String(c).trim().toLowerCase() === 'product name') && r.some(c => /(^|\s)100\s*g(m)?(\s|$)/i.test(String(c))))
  const header = headerIdx >= 0 ? rows[headerIdx] : (rows[0] || [])
  const nameIdx = header.findIndex(c => String(c).trim().toLowerCase() === 'product name')
  const priceIdx = header.findIndex(c => /(^|\s)100\s*g(m)?(\s|$)/i.test(String(c)))
  const out = [['S.NO','PRODUCT NAME','100g','200g','250g','500g','1kg']]
  let id = 1
  for (let i=(headerIdx>=0?headerIdx+1:1); i<rows.length; i++) {
    const r = rows[i]
    const name = String(r[nameIdx]||'').trim()
    const p100 = Number(String(r[priceIdx]||'').replace(/[^0-9.]/g,''))
    if (!name || !isFinite(p100) || p100<=0) continue
    out.push([id++, name, p100, p100*2, Math.round(p100*2.5), p100*5, p100*10])
  }
  const ws = xlsx.utils.aoa_to_sheet(out)
  return ws
}

function cleanSheet2(sheet) {
  const rows = xlsx.utils.sheet_to_json(sheet, { header: 1, defval: '' })
  const headerIdx = rows.findIndex(r => r.some(c => String(c).trim().toLowerCase()==='particulars'))
  const header = headerIdx >= 0 ? rows[headerIdx] : (rows[0] || [])
  const nameIdx = header.findIndex(c => String(c).trim().toLowerCase()==='particulars')
  const rateIdx = header.findIndex(c => String(c).trim().toLowerCase()==='pcs rate')
  const gramIdx = header.findIndex(c => String(c).trim().toLowerCase().startsWith('gram'))
  const out = [['S.NO','PARTICULARS','PCS RATE','GRAM']]
  let id = 1
  for (let i=(headerIdx>=0?headerIdx+1:1); i<rows.length; i++) {
    const r = rows[i]
    const name = String(r[nameIdx]||'').trim()
    const rate = Number(String(r[rateIdx]||'').replace(/[^0-9.]/g,''))
    const gramCell = String(r[gramIdx]||'').trim()
    const grams = Number(gramCell.replace(/[^0-9.]/g,''))
    if (!name || !isFinite(rate) || rate<=0) continue
    out.push([id++, name, rate, grams? `${grams}g` : ''])
  }
  const ws = xlsx.utils.aoa_to_sheet(out)
  return ws
}

const outWb = xlsx.utils.book_new()
if (wb.SheetNames[0]) {
  const ws1c = cleanSheet1(wb.Sheets[wb.SheetNames[0]])
  xlsx.utils.book_append_sheet(outWb, ws1c, 'Sheet1')
}
if (wb.SheetNames[1]) {
  const ws2c = cleanSheet2(wb.Sheets[wb.SheetNames[1]])
  xlsx.utils.book_append_sheet(outWb, ws2c, 'Sheet2')
}
fs.mkdirSync(path.dirname(output), { recursive: true })
xlsx.writeFile(outWb, output)
console.log('Wrote cleaned workbook to', output)
