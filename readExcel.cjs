const xlsx = require('xlsx');
const fs = require('fs');

const workbook = xlsx.readFile('./gameData/gaming_catalog.xlsx');
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = xlsx.utils.sheet_to_json(sheet);

fs.writeFileSync('parsed_excel.json', JSON.stringify(data, null, 2), 'utf8');
