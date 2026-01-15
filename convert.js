const fs = require('fs');  
  
let content = fs.readFileSync('darius-logo-particles-new.tsx', 'utf8');  
  
// Remove unused imports  
content = content.replace(/import Link from 'next\/link'\n/, '');  
content = content.replace(/import { AWS_LOGO_PATH } from '\.\/aws-logo-path'\n/, '');  
  
// Replace isAWS with isGold  
content = content.replace(/isAWS/g, 'isGold');  
  
// Update colors  
content = content.replace(/scatteredColor: isAWSLogo \? '#FF9900' : '#00DCFF'/g, "scatteredColor: isGoldLogo ? '#f4d03f' : '#ffffff'");  
  
// Update aria label  
content = content.replace(/aria-label="Interactive particle effect with Vercel and AWS logos"/g, 'aria-label="Interactive particle effect with DARIUS CUBED logo"');  
  
fs.writeFileSync('darius-logo-particles-new.tsx', content);  
console.log('Phase 1 done'); 
