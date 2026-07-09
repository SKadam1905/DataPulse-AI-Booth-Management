const fs = require('fs');
const file = fs.readFileSync('c:/Users/SAINATH/DataPulse-AI-Booth-Management/original_analytics.jsx');;
let lines = file.toString('utf16le').split('\\n');
console.log(lines.slice(225, 335).join('\\n'));
