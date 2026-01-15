'use client'

import { useEffect, useRef } from "react";
import { GlobeToMapTransform } from "@/components/globe-to-map-transform";
import Image from "next/image";

export default function PortfolioPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Particle system
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.opacity = Math.random() * 0.4 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = `rgba(255, 199, 0, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const particles: Particle[] = [];
    const particleCount = 80;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let hue = 0;

    const animate = () => {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, `hsl(${hue}, 15%, 5%)`);
      gradient.addColorStop(0.5, `hsl(${hue + 30}, 20%, 8%)`);
      gradient.addColorStop(1, `hsl(${hue + 60}, 15%, 5%)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.strokeStyle = `rgba(255, 199, 0, ${0.1 * (1 - distance / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      hue += 0.3;
      if (hue > 360) hue = 0;

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);
  const companies = [
    { name: "Hello Automate", logo: "/images/portfolio/Hello Automate .png" },
    { name: "Jarvio", logo: "/images/portfolio/Jarvio.png" },
    { name: "Neurent Medical", logo: "/images/portfolio/Neurent Medical.jpg" },
    { name: "PCS", logo: "/images/portfolio/PCS.png" },
    { name: "Shuttle", logo: "/images/portfolio/Shuttle.jpeg" },
    { name: "Tensorix", logo: "/images/portfolio/Tensorix .jpeg" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full -z-10"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        <div className="text-center mb-12 md:mb-20">
          <h1 className="text-4xl md:text-6xl font-sentient mb-6">
            Global Portfolio
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto">
            Our investments span across continents, building strategic partnerships in key innovation hubs worldwide.
          </p>
        </div>

        <div className="flex justify-center mb-16 w-full max-w-4xl mx-auto" style={{ minHeight: "500px" }}>
          <GlobeToMapTransform />
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
          {[
            { name: "Switzerland", emoji: "🇨🇭" },
            { name: "Galway", emoji: "🇮🇪" },
            { name: "Dublin", emoji: "🇮🇪" },
            { name: "Malta", emoji: "🇲🇹" },
            { name: "San Francisco", emoji: "🇺🇸" },
            { name: "Delaware", emoji: "🇺🇸" },
          ].map((location) => (
            <div
              key={location.name}
              className="text-center p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors"
            >
              <div className="text-3xl mb-2">{location.emoji}</div>
              <div className="text-sm font-mono text-foreground/80">{location.name}</div>
            </div>
          ))}
        </div>

        {/* Portfolio Companies Section */}
        <div className="mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-sentient mb-4">
              Portfolio Companies
            </h2>
            <p className="text-base md:text-lg text-foreground/60 max-w-2xl mx-auto">
              Partnering with innovative companies driving change across industries
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {companies.map((company) => (
              <div
                key={company.name}
                className="flex items-center justify-center p-6 rounded-xl border border-border/30 hover:border-primary/40 transition-all duration-300 bg-card/50 hover:bg-card aspect-square"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={company.logo}
                    alt={company.name}
                    width={120}
                    height={120}
                    className="object-contain w-full h-full filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
