"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Mail, User, MessageSquare, Sparkles, CheckCircle2, Upload, FileText, X } from "lucide-react";

export default function ContactPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

    // Enhanced particle system
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      hue: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.hue = Math.random() * 60 + 30; // Golden hues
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

        // Glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = `hsla(${this.hue}, 100%, 50%, ${this.opacity})`;

        ctx.fillStyle = `hsla(${this.hue}, 90%, 60%, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
      }
    }

    const particles: Particle[] = [];
    const particleCount = 120;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let hue = 45;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      // Dynamic gradient background
      const gradient = ctx.createRadialGradient(
        mouseX, mouseY, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      gradient.addColorStop(0, `hsl(${hue}, 15%, 6%)`);
      gradient.addColorStop(0.5, `hsl(${hue + 30}, 20%, 8%)`);
      gradient.addColorStop(1, `hsl(${hue + 60}, 15%, 5%)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Draw connections with mouse influence
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            // Calculate influence from mouse
            const mouseDistP1 = Math.sqrt((p1.x - mouseX) ** 2 + (p1.y - mouseY) ** 2);
            const mouseInfluence = Math.max(0, 1 - mouseDistP1 / 300);

            const baseOpacity = 0.15 * (1 - distance / 150);
            const finalOpacity = baseOpacity + mouseInfluence * 0.3;

            ctx.strokeStyle = `rgba(255, 199, 0, ${finalOpacity})`;
            ctx.lineWidth = 1 + mouseInfluence;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      hue += 0.3;
      if (hue > 105) hue = 45;

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", company: "", message: "" });
      setUploadedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full -z-10"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-primary font-mono text-sm uppercase tracking-wider">
                Get in Touch
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-sentient mb-6">
              Let's Build Something Great Together
            </h1>
            <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              Have a vision worth backing? We're here to listen. Share your story and let's explore
              how we can partner to build something exceptional.
            </p>
          </div>

          {/* Contact Form Card */}
          <div className="relative group">
            {/* Animated Glow Background */}
            <div className="absolute -inset-2 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative bg-card/70 backdrop-blur-xl rounded-3xl border border-primary/20 p-8 md:p-12 shadow-2xl">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Name Field */}
                  <div className="relative">
                    <label
                      htmlFor="name"
                      className={`absolute left-12 transition-all duration-300 pointer-events-none font-mono text-sm z-10 ${
                        focusedField === "name" || formData.name
                          ? "-top-3 left-10 text-primary bg-card px-2 text-xs"
                          : "top-4 text-foreground/50"
                      }`}
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <User
                        className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300 z-10 ${
                          focusedField === "name" ? "text-primary" : "text-foreground/30"
                        }`}
                      />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-border/50 rounded-xl focus:border-primary focus:bg-background/80 focus:outline-none transition-all duration-300 font-mono hover:border-primary/50"
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="relative">
                    <label
                      htmlFor="email"
                      className={`absolute left-12 transition-all duration-300 pointer-events-none font-mono text-sm z-10 ${
                        focusedField === "email" || formData.email
                          ? "-top-3 left-10 text-primary bg-card px-2 text-xs"
                          : "top-4 text-foreground/50"
                      }`}
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300 z-10 ${
                          focusedField === "email" ? "text-primary" : "text-foreground/30"
                        }`}
                      />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-border/50 rounded-xl focus:border-primary focus:bg-background/80 focus:outline-none transition-all duration-300 font-mono hover:border-primary/50"
                      />
                    </div>
                  </div>

                  {/* Company Field */}
                  <div className="relative">
                    <label
                      htmlFor="company"
                      className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-sm ${
                        focusedField === "company" || formData.company
                          ? "-top-3 text-primary bg-card px-2 text-xs"
                          : "top-4 text-foreground/50"
                      }`}
                    >
                      Company / Project
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("company")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-4 bg-background/50 border-2 border-border/50 rounded-xl focus:border-primary focus:bg-background/80 focus:outline-none transition-all duration-300 font-mono hover:border-primary/50"
                    />
                  </div>

                  {/* Message Field */}
                  <div className="relative">
                    <label
                      htmlFor="message"
                      className={`absolute left-12 transition-all duration-300 pointer-events-none font-mono text-sm z-10 ${
                        focusedField === "message" || formData.message
                          ? "-top-3 left-10 text-primary bg-card px-2 text-xs"
                          : "top-4 text-foreground/50"
                      }`}
                    >
                      Tell Us About Your Vision
                    </label>
                    <div className="relative">
                      <MessageSquare
                        className={`absolute left-4 top-6 w-5 h-5 transition-colors duration-300 z-10 ${
                          focusedField === "message" ? "text-primary" : "text-foreground/30"
                        }`}
                      />
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        required
                        rows={6}
                        className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-border/50 rounded-xl focus:border-primary focus:bg-background/80 focus:outline-none transition-all duration-300 font-mono resize-none hover:border-primary/50"
                      />
                    </div>
                  </div>

                  {/* File Upload Section */}
                  <div className="relative">
                    <label className="block font-mono text-sm text-foreground/70 mb-3 uppercase tracking-wider">
                      Attach Document (Optional)
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                      id="file-upload"
                    />

                    {!uploadedFile ? (
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`relative cursor-pointer group border-2 border-dashed rounded-xl p-8 transition-all duration-300 ${
                          isDragging
                            ? "border-primary bg-primary/10 scale-[1.02]"
                            : "border-border/50 bg-background/30 hover:border-primary/50 hover:bg-background/40"
                        }`}
                      >
                        {/* Animated Glow on Hover */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative flex flex-col items-center justify-center gap-4">
                          <div className="relative">
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                              <Upload className="w-8 h-8 text-primary" />
                            </div>
                          </div>

                          <div className="text-center">
                            <p className="text-foreground/80 font-mono mb-1">
                              {isDragging ? "Drop your file here" : "Click to upload or drag and drop"}
                            </p>
                            <p className="text-xs text-foreground/50 font-mono">
                              PDF, DOC, DOCX, TXT, PNG, JPG (Max 10MB)
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative group border-2 border-primary/50 bg-primary/5 rounded-xl p-6 transition-all duration-300">
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                            <FileText className="w-6 h-6 text-primary" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="text-foreground font-mono text-sm truncate mb-1">
                              {uploadedFile.name}
                            </p>
                            <p className="text-xs text-foreground/50 font-mono">
                              {(uploadedFile.size / 1024).toFixed(2)} KB
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={removeFile}
                            className="flex-shrink-0 w-8 h-8 bg-background/80 hover:bg-red-500/20 rounded-lg flex items-center justify-center transition-colors duration-200 group/remove"
                            aria-label="Remove file"
                          >
                            <X className="w-4 h-4 text-foreground/60 group-hover/remove:text-red-500 transition-colors duration-200" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary via-primary/70 to-primary rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="relative w-full py-5 bg-primary text-background font-mono font-bold uppercase tracking-wider rounded-xl hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                // Success Message
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/20 rounded-full mb-6 animate-bounce">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-sentient mb-4 text-primary">
                    Message Received!
                  </h3>
                  <p className="text-lg text-foreground/70 max-w-md mx-auto">
                    Thank you for reaching out. We'll review your message and get back to you soon.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-wider text-primary mb-2">Email</h3>
              <p className="text-foreground/60">admin@dariuscubed.com</p>
            </div>
            <div className="group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-wider text-primary mb-2">Response Time</h3>
              <p className="text-foreground/60">Within 48 hours</p>
            </div>
            <div className="group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-wider text-primary mb-2">Preferred Contact</h3>
              <p className="text-foreground/60">Email or LinkedIn</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
