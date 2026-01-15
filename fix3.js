const fs = require('fs');  
const content = fs.readFileSync('darius-logo-particles.tsx', 'utf8');  
const particleStart = content.indexOf('const vercelLogoWidth = logoHeight * (40 / 19.7762)');  
const particleEnd = content.indexOf('return {', particleStart);  
