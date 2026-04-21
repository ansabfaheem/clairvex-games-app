const raw = require('./policies.json');
const parsed = raw.map(item => {
  const line = Object.values(item)[0];
  const firstComma = line.indexOf(',');
  const secondComma = line.indexOf(',', firstComma + 1);
  const title = line.substring(0, firstComma);
  const slug = line.substring(firstComma + 1, secondComma);
  let content = line.substring(secondComma + 1);
  if (content.startsWith('"') && content.endsWith('"')) {
    content = content.substring(1, content.length - 1);
  }
  return { title, slug, content };
});
const fs = require('fs');
fs.writeFileSync('./public/gameData/policies.json', JSON.stringify(parsed, null, 2));
console.log("Formatted policies written to public/gameData/policies.json");
