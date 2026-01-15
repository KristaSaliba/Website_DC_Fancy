const fs = require('fs');  
let content = fs.readFileSync('darius-logo-particles-new.tsx', 'utf8');  
  
// Find and replace logo drawing code  
const logoStart = content.indexOf('const logoHeight = isMobile ? 60 : 120');  
const logoEnd = content.indexOf('ctx.restore()', logoStart) + 'ctx.restore()'.length;  
  
const newLogo = `const logoHeight = isMobile ? 60 : 120\n      const logoWidth = logoHeight * (350 / 100)\n      \n      ctx.translate(canvas.width / 2 - logoWidth / 2, canvas.height / 2 - logoHeight / 2)\n      \n      const scale = logoHeight / 100\n      ctx.scale(scale, scale)\n      \n      ctx.translate(10, 10)\n      \n      ctx.fillStyle = "#f4d03f"\n      ctx.beginPath()\n      ctx.moveTo(30, 0)\n      ctx.lineTo(60, 15)\n      ctx.lineTo(60, 45)\n      ctx.lineTo(30, 60)\n      ctx.lineTo(0, 45)\n      ctx.lineTo(0, 15)\n      ctx.closePath()\n      ctx.fill()\n      \n      ctx.strokeStyle = "#ffffff"\n      ctx.lineWidth = 2\n      ctx.stroke()\n      \n      ctx.strokeStyle = "#ffffff"\n      ctx.lineWidth = 1.5\n      ctx.globalAlpha = 0.6\n      ctx.beginPath()\n      ctx.moveTo(30, 0)\n      ctx.lineTo(30, 30)\n      ctx.lineTo(60, 45)\n      ctx.stroke()\n      \n      ctx.beginPath()\n      ctx.moveTo(30, 30)\n      ctx.lineTo(0, 45)\n      ctx.stroke()\n      \n      ctx.beginPath()\n      ctx.moveTo(30, 30)\n      ctx.lineTo(30, 60)\n      ctx.stroke()\n      \n      ctx.globalAlpha = 1\n      \n      ctx.fillStyle = "#ffffff"\n      ctx.font = "600 30px Playfair Display, Georgia, serif"\n      ctx.letterSpacing = "4px"\n      ctx.fillText("DARIUS", 80, 38)\n      \n      ctx.fillStyle = "#c9a227"\n      ctx.fillText("CUBED", 80, 72)\n\n      ctx.restore()`;  
  
content = content.substring(0, logoStart) + newLogo + content.substring(logoEnd);  
  
fs.writeFileSync('darius-logo-particles-new.tsx', content);  
console.log('Phase 2 done'); 
