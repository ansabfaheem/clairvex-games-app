const xlsx = require('xlsx');
const fs = require('fs');
const workbook = xlsx.readFile('./policies.xlsx');
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const data = xlsx.utils.sheet_to_json(sheet);
fs.writeFileSync('./policies.json', JSON.stringify(data, null, 2), 'utf8');
console.log('Extraction complete');
