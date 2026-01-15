"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"

interface PortfolioLocation {
  name: string
  coordinates: [number, number]
}

interface RotatingEarthProps {
  width?: number
  height?: number
  className?: string
  portfolioLocations?: PortfolioLocation[]
}

export default function RotatingEarth({
  width = 800,
  height = 600,
  className = "",
  portfolioLocations = [
    { name: "Switzerland", coordinates: [8.2275, 46.8182] },
    { name: "Dublin", coordinates: [-6.2603, 53.3498] },
    { name: "Malta", coordinates: [14.3754, 35.9375] },
    { name: "San Francisco", coordinates: [-122.4194, 37.7749] },
    { name: "Delaware", coordinates: [-75.5277, 39.3185] },
  ]
}: RotatingEarthProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const animationTimeRef = useRef(0)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const context = canvas.getContext("2d")
    if (!context) return

    const containerWidth = Math.min(width, window.innerWidth - 40)
    const containerHeight = Math.min(height, window.innerHeight - 100)
    const radius = Math.min(containerWidth, containerHeight) / 2.5

    const dpr = window.devicePixelRatio || 1
    canvas.width = containerWidth * dpr
    canvas.height = containerHeight * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = `${containerHeight}px`
    context.scale(dpr, dpr)

    const projection = d3
      .geoOrthographic()
      .scale(radius)
      .translate([containerWidth / 2, containerHeight / 2])
      .clipAngle(90)

    const path = d3.geoPath().projection(projection).context(context)

    let landFeatures: any
    let animationFrameId: number

    const render = () => {
      context.clearRect(0, 0, containerWidth, containerHeight)

      const currentScale = projection.scale()
      const scaleFactor = currentScale / radius

      // Draw ocean
      context.beginPath()
      context.arc(containerWidth / 2, containerHeight / 2, currentScale, 0, 2 * Math.PI)
      context.fillStyle = "#000000"
      context.fill()
      context.strokeStyle = "#ffffff"
      context.lineWidth = 2 * scaleFactor
      context.stroke()

      if (landFeatures) {
        // Draw graticule
        const graticule = d3.geoGraticule()
        context.beginPath()
        path(graticule())
        context.strokeStyle = "#ffffff"
        context.lineWidth = 1 * scaleFactor
        context.globalAlpha = 0.25
        context.stroke()
        context.globalAlpha = 1

        // Draw and fill land
        context.beginPath()
        landFeatures.features.forEach((feature: any) => {
          path(feature)
        })
        context.fillStyle = "#1a1a1a"
        context.fill()
        context.strokeStyle = "#ffffff"
        context.lineWidth = 1 * scaleFactor
        context.stroke()

        // Draw portfolio markers
        animationTimeRef.current += 0.02
        const pulsePhase = animationTimeRef.current

        portfolioLocations.forEach((location, index) => {
          const projected = projection(location.coordinates)

          if (projected) {
            const [x, y] = projected
            const distance = d3.geoDistance(
              location.coordinates,
              projection.invert!([containerWidth / 2, containerHeight / 2]) || [0, 0]
            )
            const isVisible = distance < Math.PI / 2

            if (isVisible) {
              const staggeredPhase = pulsePhase + index * 0.5
              const pulse = Math.sin(staggeredPhase) * 0.5 + 0.5

              // Glow
              const glowRadius = (8 + pulse * 4) * scaleFactor
              const glowGradient = context.createRadialGradient(x, y, 0, x, y, glowRadius)
              glowGradient.addColorStop(0, `rgba(255, 199, 0, ${0.8 * pulse})`)
              glowGradient.addColorStop(0.5, `rgba(255, 199, 0, ${0.4 * pulse})`)
              glowGradient.addColorStop(1, "rgba(255, 199, 0, 0)")

              context.beginPath()
              context.arc(x, y, glowRadius, 0, 2 * Math.PI)
              context.fillStyle = glowGradient
              context.fill()

              // Inner circle
              const innerRadius = (3 + pulse * 1.5) * scaleFactor
              context.beginPath()
              context.arc(x, y, innerRadius, 0, 2 * Math.PI)
              context.fillStyle = "#FFC700"
              context.fill()

              // Center dot
              context.beginPath()
              context.arc(x, y, 2 * scaleFactor, 0, 2 * Math.PI)
              context.fillStyle = "#ffffff"
              context.fill()

              // Label
              const centerX = containerWidth / 2
              const centerY = containerHeight / 2
              const dx = x - centerX
              const dy = y - centerY
              const angle = Math.atan2(dy, dx)

              const labelDistance = 60
              const labelX = x + Math.cos(angle) * labelDistance
              const labelY = y + Math.sin(angle) * labelDistance

              context.font = `${11 * scaleFactor}px monospace`
              context.fillStyle = "#FFC700"
              context.textAlign = Math.cos(angle) > 0 ? "left" : "right"
              context.textBaseline = "middle"
              context.fillText(location.name, labelX, labelY)
            }
          }
        })
      }
    }

    const rotation: [number, number] = [0, 0]
    let autoRotate = true

    const animate = () => {
      if (autoRotate && landFeatures) {
        rotation[0] += 0.5
        projection.rotate(rotation)
        render()
      }
      animationFrameId = requestAnimationFrame(animate)
    }

    const handleMouseDown = (event: MouseEvent) => {
      autoRotate = false
      const startX = event.clientX
      const startY = event.clientY
      const startRotation: [number, number] = [rotation[0], rotation[1]]

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const dx = moveEvent.clientX - startX
        const dy = moveEvent.clientY - startY
        rotation[0] = startRotation[0] + dx * 0.5
        rotation[1] = Math.max(-90, Math.min(90, startRotation[1] - dy * 0.5))
        projection.rotate(rotation)
        render()
      }

      const handleMouseUp = () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
        setTimeout(() => { autoRotate = true }, 10)
      }

      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    const loadWorldData = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(
          "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json"
        )
        if (!response.ok) throw new Error("Failed to load land data")
        landFeatures = await response.json()
        setIsLoading(false)
        render()
      } catch (err) {
        console.error("Error loading world data:", err)
        setError("Failed to load map data")
        setIsLoading(false)
      }
    }

    canvas.addEventListener("mousedown", handleMouseDown)
    animate()
    loadWorldData()

    return () => {
      cancelAnimationFrame(animationFrameId)
      canvas.removeEventListener("mousedown", handleMouseDown)
    }
  }, [width, height, portfolioLocations])

  if (error) {
    return (
      <div className={`flex items-center justify-center bg-card rounded-2xl p-8 ${className}`}>
        <div className="text-center">
          <p className="text-destructive font-semibold mb-2">Error loading Earth visualization</p>
          <p className="text-muted-foreground text-sm">{error}</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className={`flex items-center justify-center bg-background rounded-2xl p-8 ${className}`} style={{ minHeight: "600px" }}>
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent mb-4"></div>
          <p className="text-foreground/60 text-sm">Loading global portfolio map...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-auto rounded-2xl bg-background"
        style={{ maxWidth: "100%", height: "auto" }}
      />
      <div className="absolute bottom-4 left-4 text-xs text-muted-foreground px-2 py-1 rounded-md bg-neutral-900">
        Drag to rotate
      </div>
    </div>
  )
}
