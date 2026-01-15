"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Target, Users, Sparkles } from "lucide-react";

interface OperatingPrinciple {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  points: string[];
}

const operatingPrinciples: OperatingPrinciple[] = [
  {
    icon: <Target className="w-8 h-8" />,
    title: "Early-Stage, High Conviction",
    subtitle: "Concentrated Capital, Strategic Deployment",
    points: [
      "Check sizes: €100k - €1M, meticulously calibrated to stage and opportunity",
      "Investment range: Pre-seed through Series A, capturing transformative early growth",
      "Sector agnostic with deep domain expertise in fintech, tradetech, digital infrastructure, and blockchain innovation",
      "Strategic capital deployment where our expertise translates into measurable competitive advantage",
      "High-conviction thesis-driven approach: we invest where we can fundamentally move the needle",
    ],
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "What We Seek",
    subtitle: "Exceptional Founders, Ambitious Visions",
    points: [
      "Visionary founders with differentiated insights and the tenacity to redefine their markets",
      "Technology as strategic enabler: not just product, but platform for sustainable advantage",
      "Markets where our operational DNA and network effects create exponential value",
      "Authentic partnership alignment with founders who value strategic collaboration over transactional capital",
      "Long-term orientation with shared commitment to building generational enterprises",
    ],
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "What We Deliver",
    subtitle: "Beyond Capital: Strategic Acceleration",
    points: [
      "Hands-on operational support across brand architecture, go-to-market strategy, and growth mechanics",
      "Deep-network access connecting founders to world-class talent, strategic partners, and follow-on capital",
      "Marketing and positioning expertise forged from scaling ventures in competitive landscapes",
      "Thought partnership on critical inflection points like product-market fit, expansion, and scaling decisions",
      "Unwavering respect for founder vision and cap table integrity. We amplify, never dilute",
    ],
  },
];

function OperatingCard({ principle, index }: { principle: OperatingPrinciple; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Animated Background Gradient */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative bg-card/80 backdrop-blur-md rounded-2xl p-8 md:p-10 border border-border/50 group-hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
        {/* Icon with Glow Effect */}
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
            {principle.icon}
          </div>
        </div>

        {/* Title Section */}
        <div className="mb-6">
          <h3 className="text-2xl md:text-3xl font-sentient mb-2 group-hover:text-primary transition-colors duration-300">
            {principle.title}
          </h3>
          <p className="text-sm md:text-base font-mono text-primary/80 uppercase tracking-wider">
            {principle.subtitle}
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent mb-6" />

        {/* Points List */}
        <ul className="space-y-4">
          {principle.points.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 group/item"
              style={{
                animation: isVisible ? `slideIn 0.5s ease-out ${(idx + 1) * 100}ms both` : "none",
              }}
            >
              <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover/item:translate-x-1 transition-transform duration-300" />
              <span className="text-foreground/80 leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>

        {/* Corner Accents */}
        <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/20 rounded-tr-2xl group-hover:border-primary/60 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary/20 rounded-bl-2xl group-hover:border-primary/60 transition-colors duration-500" />
      </div>
    </div>
  );
}

export default function HowWeOperatePage() {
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
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full -z-10"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24 max-w-4xl mx-auto">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">
              Our Operating Philosophy
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-sentient mb-6 animate-fade-in">
            How We Operate
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 leading-relaxed animate-fade-in-delay">
            We combine strategic capital with operational expertise, deep networks, and unwavering
            commitment to founder success. Our approach is deliberate, concentrated, and designed
            for maximum impact.
          </p>
        </div>

        {/* Operating Principles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto mb-20">
          {operatingPrinciples.map((principle, index) => (
            <OperatingCard key={principle.title} principle={principle} index={index} />
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-card/60 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-primary/30">
              <h2 className="text-3xl md:text-4xl font-sentient mb-4 text-primary">
                Building Together
              </h2>
              <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
                We're not just investors, we're partners in the truest sense. If you're building
                something exceptional and our approach resonates, we'd welcome the conversation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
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

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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
