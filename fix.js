const fs = require('fs');  
  
const content = fs.readFileSync('darius-logo-particles.tsx', 'utf8');  
  
// Remove unused imports  
let newContent = content.replace(/import Link from 'next\/link'\n/, '');  
newContent = newContent.replace(/import { AWS_LOGO_PATH } from '\.\/aws-logo-path'\n/, '');  
  
// Replace isAWS with isGold  
newContent = newContent.replace(/isAWS/g, 'isGold');  
  
// Update colors  
newContent = newContent.replace(/scatteredColor: isAWSLogo \? '#FF9900' : '#00DCFF'/g, "scatteredColor: isGoldLogo ? '#f4d03f' : '#ffffff'");  
  
// Update aria label  
newContent = newContent.replace(/aria-label="Interactive particle effect with Vercel and AWS logos"/g, 'aria-label="Interactive particle effect with DARIUS CUBED logo"');  
  
fs.writeFileSync('darius-logo-particles.tsx', newContent);  
console.log('Phase 1 complete'); 
