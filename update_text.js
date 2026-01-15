const fs = require('fs');  
let c = fs.readFileSync('darius-logo-particles.tsx', 'utf8');  
c = c.replace(/Interactive particle effect with Vercel and AWS logos/g, 'Interactive particle effect with DARIUS CUBED logo');  
fs.writeFileSync('darius-logo-particles.tsx', c);  
console.log('Aria label updated'); 
