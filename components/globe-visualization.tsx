"use client"

import { useEffect, useState } from "react"

interface Location {
  name: string
  top: string
  left: string
  delay: number
}

export default function GlobeVisualization() {
  const [rotation, setRotation] = useState(0)

  const locations: Location[] = [
    { name: "Switzerland", top: "35%", left: "52%", delay: 0 },
    { name: "Dublin", top: "30%", left: "48%", delay: 0.5 },
    { name: "Malta", top: "42%", left: "53%", delay: 1 },
    { name: "San Francisco", top: "38%", left: "20%", delay: 1.5 },
    { name: "Delaware", top: "35%", left: "28%", delay: 2 },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.5) % 360)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full max-w-[900px] mx-auto" style={{ aspectRatio: "3/2" }}>
      {/* Globe container */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Main globe sphere */}
        <div
          className="relative rounded-full bg-gradient-to-br from-neutral-900 via-black to-neutral-800 shadow-2xl"
          style={{
            width: "min(600px, 80%)",
            height: "min(600px, 80%)",
            boxShadow: "0 0 100px rgba(0, 0, 0, 0.8), inset 0 0 100px rgba(0, 0, 0, 0.8)",
            border: "2px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Latitude lines */}
          {[20, 35, 50, 65, 80].map((percentage) => (
            <div
              key={`lat-${percentage}`}
              className="absolute left-1/2 -translate-x-1/2 border-t border-white/10"
              style={{
                top: `${percentage}%`,
                width: `${100 - Math.abs(50 - percentage) * 1.2}%`,
                height: "1px",
              }}
            />
          ))}

          {/* Longitude lines */}
          {[15, 30, 45, 60, 75].map((percentage) => (
            <div
              key={`long-${percentage}`}
              className="absolute top-1/2 -translate-y-1/2 border-l border-white/10 rounded-full"
              style={{
                left: `${percentage}%`,
                height: "95%",
                width: "1px",
              }}
            />
          ))}

          {/* Animated markers */}
          {locations.map((location, index) => (
            <div
              key={location.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                top: location.top,
                left: location.left,
              }}
            >
              {/* Pulsing glow */}
              <div
                className="absolute inset-0 rounded-full animate-ping"
                style={{
                  background: "radial-gradient(circle, rgba(255, 199, 0, 0.6) 0%, transparent 70%)",
                  width: "24px",
                  height: "24px",
                  transform: "translate(-50%, -50%)",
                  animationDelay: `${location.delay}s`,
                  animationDuration: "2s",
                }}
              />

              {/* Main marker dot */}
              <div
                className="relative w-4 h-4 rounded-full bg-yellow-400 shadow-lg"
                style={{
                  transform: "translate(-50%, -50%)",
                  boxShadow: "0 0 20px rgba(255, 199, 0, 0.8)",
                }}
              >
                {/* Inner dot */}
                <div className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-white" />
              </div>

              {/* Label */}
              <div
                className="absolute whitespace-nowrap text-xs font-mono text-yellow-400 bg-black/80 px-2 py-1 rounded border border-yellow-400/30"
                style={{
                  top: index % 2 === 0 ? "-30px" : "20px",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              >
                {location.name}
              </div>
            </div>
          ))}

          {/* Rotating continent shapes (simplified) */}
          <div
            className="absolute inset-0 rounded-full opacity-20"
            style={{
              background: `
                radial-gradient(ellipse 80px 60px at 45% 35%, rgba(255, 255, 255, 0.3) 0%, transparent 50%),
                radial-gradient(ellipse 100px 80px at 55% 45%, rgba(255, 255, 255, 0.25) 0%, transparent 50%),
                radial-gradient(ellipse 60px 90px at 20% 40%, rgba(255, 255, 255, 0.2) 0%, transparent 50%),
                radial-gradient(ellipse 70px 50px at 70% 60%, rgba(255, 255, 255, 0.2) 0%, transparent 50%)
              `,
              transform: `rotate(${rotation}deg)`,
              transition: "transform 0.05s linear",
            }}
          />

          {/* Glossy overlay */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.2) 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      {/* Instruction text */}
      <div className="absolute bottom-4 left-4 text-xs text-muted-foreground px-2 py-1 rounded-md bg-neutral-900">
        Global investment locations
      </div>
    </div>
  )
}
