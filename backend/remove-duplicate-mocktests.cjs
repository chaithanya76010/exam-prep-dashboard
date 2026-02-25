const fs = require('fs');

// Read the mocktests.json file
const data = fs.readFileSync('mocktests.json', 'utf8');
let mocktests = JSON.parse(data);

// Remove duplicates based on _id, keeping the first occurrence
const seen = new Set();
const uniqueMocktests = [];
for (const test of mocktests) {
    if (!seen.has(test._id)) {
        seen.add(test._id);
        uniqueMocktests.push(test);
    }
}

// Write back to file
fs.writeFileSync('mocktests.json', JSON.stringify(uniqueMocktests, null, 2));

console.log('Removed duplicate mocktests, kept one of each.');