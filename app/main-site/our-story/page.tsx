"use client";

import { useEffect, useRef } from "react";

export default function OurStoryPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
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
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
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

    // Create particles
    const particles: Particle[] = [];
    const particleCount = 100;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Gradient animation
    let hue = 0;

    const animate = () => {
      // Animated gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, `hsl(${hue}, 20%, 5%)`);
      gradient.addColorStop(0.5, `hsl(${hue + 20}, 25%, 8%)`);
      gradient.addColorStop(1, `hsl(${hue + 40}, 20%, 5%)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Draw connections between nearby particles
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.strokeStyle = `rgba(255, 199, 0, ${0.15 * (1 - distance / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      hue += 0.2;
      if (hue > 360) hue = 0;

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full -z-10"
      />

      <div className="relative z-10 container mx-auto px-4 py-32 md:py-40">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-sentient mb-8 text-center">
            Our Story
          </h1>

          <div className="space-y-12 text-lg md:text-xl leading-relaxed">
            <div>
              <h2 className="text-3xl md:text-4xl font-sentient text-primary mb-6">
                A Legacy of Building
              </h2>
              <p className="text-foreground/80">
                Forged from a decade of hands-on experience scaling ventures at the intersection of technology, finance, and brand-driven innovation, Darius Cubed emerged from a fundamental truth: capital alone is never enough.
              </p>
            </div>

            <p className="text-foreground/80">
              We partner with exceptional founders from the earliest stages, weaving deep operational expertise with a trusted, long-term perspective. Our approach combines strategic insight with genuine partnership, transforming ambitious visions into enduring enterprises.
            </p>

            <p className="text-foreground/80">
              Privately held, founder-led, and intentionally small, we move with agility while thinking in generations. This deliberate scale enables us to cultivate meaningful relationships and build lasting value alongside the companies we back.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
