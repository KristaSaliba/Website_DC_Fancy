const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const isMobile = window.innerWidth < 768;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let textImageData = null;

function createTextImage() {
  ctx.fillStyle = "white";
  ctx.save();
  
  const logoHeight = isMobile ? 90 : 180;
  const logoWidth = logoHeight * (350 / 100);
  
  ctx.translate(canvas.width / 2 - logoWidth / 2, canvas.height / 2 - logoHeight / 2);
  
  const scale = logoHeight / 100;
  ctx.scale(scale, scale);
  
  ctx.translate(10, 10);
  
  ctx.fillStyle = "#f4d03f";
  ctx.beginPath();
  ctx.moveTo(30, 0);
  ctx.lineTo(60, 15);
  ctx.lineTo(60, 45);
  ctx.lineTo(30, 60);
  ctx.lineTo(0, 45);
  ctx.lineTo(0, 15);
  ctx.closePath();
  ctx.fill();
  
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.stroke();
  
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  ctx.moveTo(30, 0);
  ctx.lineTo(30, 30);
  ctx.lineTo(60, 45);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.moveTo(30, 30);
  ctx.lineTo(0, 45);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.moveTo(30, 30);
  ctx.lineTo(30, 60);
  ctx.stroke();
  
  ctx.globalAlpha = 1;
  
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 30px Playfair Display, Georgia, serif";
  ctx.letterSpacing = "4px";
  ctx.fillText("DARIUS", 80, 38);
  
  ctx.fillStyle = "#c9a227";
  ctx.fillText("CUBED", 80, 72);
  
  ctx.restore();
  
  textImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  return scale;
}

function createParticle(scale) {
  const data = textImageData.data;
  
  for (let attempt = 0; attempt < 100; attempt++) {
    const x = Math.floor(Math.random() * canvas.width);
    const y = Math.floor(Math.random() * canvas.height);
    
    if (data[(y * canvas.width + x) * 4 + 3] > 128) {
      const logoHeight = isMobile ? 90 : 180;
      const logoWidth = logoHeight * (350 / 100);
      const centerX = canvas.width / 2;
      const isGoldLogo = x >= centerX - logoWidth / 2 && x <= centerX + logoWidth / 2;
      return {
        x: x,
        y: y,
        baseX: x,
        baseY: y,
        size: Math.random() * 1 + 0.5,
        color: "white",
        scatteredColor: isGoldLogo ? "#f4d03f" : "#ffffff",
        isGold: isGoldLogo,
        life: Math.random() * 100 + 50
      };
    }
  }
  
  return null;
}

function createInitialParticles(scale) {
  const baseParticleCount = 7000;
  const particleCount = Math.floor(baseParticleCount * Math.sqrt((canvas.width * canvas.height) / (1920 * 1080)));
  for (let i = 0; i < particleCount; i++) {
    const particle = createParticle(scale);
    if (particle) particles.push(particle);
  }
}

let mouseX = 0, mouseY = 0;
const maxDistance = 240;

function animate(scale) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const dx = mouseX - p.x;
    const dy = mouseY - p.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < maxDistance) {
      const force = (maxDistance - distance) / maxDistance;
      const angle = Math.atan2(dy, dx);
      const moveX = Math.cos(angle) * force * 60;
      const moveY = Math.sin(angle) * force * 60;
      p.x = p.baseX - moveX;
      p.y = p.baseY - moveY;
      
      ctx.fillStyle = p.scatteredColor;
    } else {
      p.x += (p.baseX - p.x) * 0.1;
      p.y += (p.baseY - p.y) * 0.1;
      ctx.fillStyle = "white";
    }
    
    ctx.fillRect(p.x, p.y, p.size, p.size);
    
    p.life--;
    if (p.life <= 0) {
      const newParticle = createParticle(scale);
      if (newParticle) {
        particles[i] = newParticle;
      } else {
        particles.splice(i, 1);
        i--;
      }
    }
  }
  
  const baseParticleCount = 7000;
  const targetParticleCount = Math.floor(baseParticleCount * Math.sqrt((canvas.width * canvas.height) / (1920 * 1080)));
  while (particles.length < targetParticleCount) {
    const newParticle = createParticle(scale);
    if (newParticle) particles.push(newParticle);
  }
  
  requestAnimationFrame(() => animate(scale));
}

const scale = createTextImage();
createInitialParticles(scale);
animate(scale);

canvas.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

canvas.addEventListener("mouseleave", () => {
  mouseX = 0;
  mouseY = 0;
});

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = [];
  const newScale = createTextImage();
  createInitialParticles(newScale);
});