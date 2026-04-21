const fs = require('fs');

const data = JSON.parse(fs.readFileSync('parsed_excel.json', 'utf8'));

const imageMap = {
  "world war z": "worldwarz.jpeg",
  "mafia 2": "mafia2.jpeg",
  "beamng": "beamng.jpeg",
  "uncharted 4": "uncharted4.jpeg",
  "spiderman miles morales": "milesmorales.jpeg",
  "god of war ragnarok": "godofwar.ragnaroke.jpeg",
  "forza horizon 5": "horizon5.jpeg",
  "fallout 4": "fallout4.jpeg",
  "call of duty:inifnite warfare": "cod.infinewarfare.jpeg",
  "wwe 2k20": "wwe20.jpeg",
  "mafia definitive": "mafia1.jpeg",
  "batman arkham knight": "batmanknight.jpeg",
  "witcher 3": "witcher3.jpeg",
  "spiderman 2": "spiderman2.jpeg",
  "god of war": "godofwar.jpeg",
  "forza horizon 4": "horizon4.jpeg",
  "detroit become human": "detroitbecomehuman.jpeg",
  "tomb raider": "tombraider.jpeg",
  "mafia 3": "mafia3.jpeg",
  "batman arkham city": "batmancity.jpeg",
  "last of us 2": "lastofus2.jpeg",
  "spiderman remastered": "spidermanremastred.jpeg",
  "Grand Theft Auto 5": "gta5.jpeg",
  "sekiro shadows die twice": "sekiroshadows.jpeg",
  "days gone": "daysgone.jpeg",
  "motogp 24": "motogp24.jpeg",
  "little nightmares 2": "nightmares2.jpeg",
  "resident evil village": "residentevil.jpeg",
  "last of us 1": "lastofus1.jpeg",
  "red dead redemption": "rdr2.jpeg",
  "ghost of tsushima": "ghostoftsushima.jpeg",
  "elden ring": "eldenring.jpeg",
  "cyberpunk 2077": "cyberpunk.jpeg"
};

// Map each product to the exact file
data.forEach(item => {
  if (imageMap[item.name]) {
    item.image = imageMap[item.name];
  }
});

// Write to public folder where React is fetching from
fs.writeFileSync('./public/gameData/products.json', JSON.stringify(data, null, 2), 'utf8');

// Write to the original just in case
fs.writeFileSync('./gameData/products.json', JSON.stringify(data, null, 2), 'utf8');

console.log("Products successfully updated with correct images and links!");
