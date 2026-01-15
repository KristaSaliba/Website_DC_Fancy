const fs = require('fs'); 
let c = fs.readFileSync('darius-logo-particles.tsx', 'utf8');  
c = c.replace(/isAWS: boolean/g, 'isGold: boolean');  
c = c.replace(/isAWSLogo/g, 'isGold');  
c = c.replace(/isAWS: isGold/g, 'isGold: isGold');  
fs.writeFileSync('darius-logo-particles.tsx', c); 
