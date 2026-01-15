"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface TeamMember {
  name: string;
  title: string;
  description: string;
  image: string;
  linkedin: string;
  imageHover?: string; // Optional alternate image for hover
}

const teamMembers: TeamMember[] = [
  {
    name: "PJ Impey",
    title: "Principal",
    description: "Championing opportunities, operational insight, and network growth.",
    image: "/images/team/PJ.jpeg",
    linkedin: "https://www.linkedin.com/in/pj-impey-1bb22556/",
  },
  {
    name: "Nicole Morton",
    title: "CFO",
    description: "International finance and treasury leadership.",
    image: "/images/team/Nicole 2.jpeg",
    linkedin: "https://www.linkedin.com/in/nicole-morton-41823a74/",
  },
  {
    name: "Krista Saliba",
    title: "Project Director",
    description: "Corporate governance lead, portfolio support, and growth enabler.",
    image: "/images/team/Krista.jpeg",
    linkedin: "https://www.linkedin.com/in/krista-saliba-494aa746/",
  },
];

function TeamMemberCard({ member, index }: { member: TeamMember; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative"
      style={{
        animationDelay: `${index * 0.2}s`,
      }}
    >
      {/* Animated background glow */}
      <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/50 group-hover:border-primary/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/20">
        {/* Image Container with Hover Effect */}
        <div
          className="relative aspect-square overflow-hidden cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main Image */}
          <div className={`relative w-full h-full transition-all duration-700 ${isHovered ? 'scale-110 brightness-110' : 'scale-100'}`}>
            <Image
              src={member.image}
              alt={member.name}
              fill
              className={`object-cover transition-all duration-700 ${isHovered ? 'saturate-150 contrast-110' : 'grayscale saturate-100'}`}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          {/* Animated Overlay Pattern */}
          <div className={`absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay`} />

          {/* Particle Effect Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {isHovered && (
              <div className="absolute inset-0 animate-pulse">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-primary/60 rounded-full animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: `${2 + Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Scan Line Effect */}
          <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-primary/30 to-transparent h-full w-full translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none`} />
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className="text-2xl md:text-3xl font-sentient group-hover:text-primary transition-colors duration-300">
              {member.name}
            </h3>
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-colors duration-300 flex-shrink-0"
              aria-label={`${member.name} on LinkedIn`}
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
          <p className="text-primary font-mono text-sm mb-4 uppercase tracking-wider">
            {member.title}
          </p>
          <p className="text-foreground/70 leading-relaxed">
            {member.description}
          </p>
        </div>

        {/* Corner Accent */}
        <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-primary/20 group-hover:border-primary/60 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-primary/20 group-hover:border-primary/60 transition-colors duration-500" />
      </div>
    </div>
  );
}

export default function TeamPage() {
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

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full -z-10"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h1 className="text-5xl md:text-7xl font-sentient mb-6 animate-fade-in">
            Our Team
          </h1>
          <p className="text-xl md:text-2xl text-foreground/60 max-w-3xl mx-auto animate-fade-in-delay">
            The team behind Darius Cubed, bringing decades of expertise in venture capital, operations, and strategic growth.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto">
          {teamMembers.map((member, index) => (
            <TeamMemberCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) translateX(20px);
            opacity: 0;
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s both;
        }
      `}</style>
    </div>
  );
}
