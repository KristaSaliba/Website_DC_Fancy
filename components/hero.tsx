"use client";

import dynamic from "next/dynamic";

const GL = dynamic(() => import("./gl").then((mod) => mod.GL), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export function Hero() {
  return (
    <div className="flex flex-col h-svh justify-between">
      <GL hovering={false} />

      <div className="pb-16 text-center relative overflow-hidden flex flex-col justify-center h-full">
        <p className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-sentient italic text-primary/90 mb-12">
          Investing in
        </p>
        <div className="relative w-full overflow-hidden py-8">
          <div className="animate-marquee whitespace-nowrap">
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono neon-glow-text mx-12">
              Venture Capital
            </span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono text-primary mx-4">•</span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono neon-glow-text mx-12">
              Venture Builds
            </span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono text-primary mx-4">•</span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono neon-glow-text mx-12">
              Private Equity
            </span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono text-primary mx-4">•</span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono neon-glow-text mx-12">
              Venture Debt
            </span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono text-primary mx-4">•</span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono neon-glow-text mx-12">
              Secondaries
            </span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono text-primary mx-4">•</span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono neon-glow-text mx-12">
              Co-Investments
            </span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-mono text-primary mx-4">•</span>
          </div>
        </div>
      </div>
    </div>
  );
}
