const fs = require('fs');  
let c = fs.readFileSync('darius-logo-particles.tsx', 'utf8');  
const lines = c.split('\\n');  
let result = [];  
let skip = false;  
let inVercelSection = false; 
for (let i = 0; i < lines.length; i++) {  
  const line = lines[i];  
  if (line.includes('const vercelLogoWidth')) {  
    inVercelSection = true;  
    result.push('      const logoWidth = logoHeight * (350 / 100)');  
    result.push('      ');  
    result.push('      ctx.translate(canvas.width / 2 - logoWidth / 2, canvas.height / 2 - logoHeight / 2)');  
    result.push('      ');  
    result.push('      const scale = logoHeight / 100');  
    result.push('      ctx.scale(scale, scale)');  
    result.push('      ');  
    result.push('      ctx.translate(10, 10)');  
    result.push('      ');  
    result.push('      ctx.fillStyle = \"#f4d03f\"');  
    result.push('      ctx.beginPath()');  
    result.push('      ctx.moveTo(30, 0)');  
    result.push('      ctx.lineTo(60, 15)');  
    result.push('      ctx.lineTo(60, 45)');  
    result.push('      ctx.lineTo(30, 60)');  
    result.push('      ctx.lineTo(0, 45)');  
    result.push('      ctx.lineTo(0, 15)');  
    result.push('      ctx.closePath()');  
    result.push('      ctx.fill()');  
    result.push('      ');  
    result.push('      ctx.strokeStyle = \"#ffffff\"');  
    result.push('      ctx.lineWidth = 2');  
    result.push('      ctx.stroke()');  
    result.push('      ');  
    result.push('      ctx.strokeStyle = \"#ffffff\"');  
    result.push('      ctx.lineWidth = 1.5');  
    result.push('      ctx.globalAlpha = 0.6');  
    result.push('      ctx.beginPath()');  
    result.push('      ctx.moveTo(30, 0)');  
    result.push('      ctx.lineTo(30, 30)');  
    result.push('      ctx.lineTo(60, 45)');  
    result.push('      ctx.stroke()');  
    result.push('      ');  
    result.push('      ctx.beginPath()');  
    result.push('      ctx.moveTo(30, 30)');  
    result.push('      ctx.lineTo(0, 45)');  
    result.push('      ctx.stroke()');  
    result.push('      ');  
    result.push('      ctx.beginPath()');  
    result.push('      ctx.moveTo(30, 30)');  
    result.push('      ctx.lineTo(30, 60)');  
    result.push('      ctx.stroke()');  
    result.push('      ');  
    result.push('      ctx.globalAlpha = 1');  
    result.push('      ');  
    result.push('      ctx.fillStyle = \"#ffffff\"');  
    result.push('      ctx.font = \"600 30px Playfair Display, Georgia, serif\"');  
    result.push('      ctx.letterSpacing = \"4px\"');  
    result.push('      ctx.fillText(\"DARIUS\", 80, 38)');  
    result.push('      ');  
    result.push('      ctx.fillStyle = \"#c9a227\"');  
    result.push('      ctx.fillText(\"CUBED\", 80, 72)');  
    skip = true;  
    continue;  
  } 
  if (inVercelSection) {  
    if (line.includes('return Math.max(vercelScale, awsScale)')) {  
      result.push('      return scale');  
      inVercelSection = false;  
      skip = false;  
    } else {  
      continue;  
    }  
  }  
  result.push(line);  
} 
fs.writeFileSync('darius-logo-particles.tsx', result.join('\\n'));  
console.log('Logo drawing updated'); 
