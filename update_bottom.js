const fs = require('fs');  
let c = fs.readFileSync('darius-logo-particles.tsx', 'utf8');  
const lines = c.split('\\n');  
let result = [];  
let inBottomText = false;  
for (let i = 0; i < lines.length; i++) {  
  const line = lines[i];  
  if (line.includes('Join the')) {  
    inBottomText = true;  
    result.push('          Welcome to{\' \'}');  
    result.push('          <span className=\"text-white font-semibold\">DARIUS CUBED</span>');  
    continue;  
  }  
  if (inBottomText && line.includes('</p>')) {  
    inBottomText = false;  
  }  
  if (inBottomText && line.includes('<style>')) {  
    continue;  
  }  
  if (inBottomText && line.includes('</style>')) {  
    continue;  
  }  
  if (!inBottomText || !line.includes('v0 Happy Hour')) {  
    result.push(line);  
  }  
}  
fs.writeFileSync('darius-logo-particles.tsx', result.join('\\n'));  
console.log('Bottom text updated'); 
