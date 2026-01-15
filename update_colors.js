const fs = require('fs');  
let c = fs.readFileSync('darius-logo-particles.tsx', 'utf8');  
c = c.replace(/scatteredColor: isGold \? '#FF9900' : '#00DCFF'/g, "scatteredColor: isGold ? '#f4d03f' : '#ffffff'");  
fs.writeFileSync('darius-logo-particles.tsx', c);  
console.log('Done'); 
