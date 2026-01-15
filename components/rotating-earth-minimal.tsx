"use client"

import { useEffect, useRef } from "react"

interface Location {
  name: string
  coordinates: [number, number] // [longitude, latitude]
}

interface MinimalGlobeProps {
  width?: number
  height?: number
  portfolioLocations: Location[]
}

export default function RotatingEarthMinimal({ width = 900, height = 600, portfolioLocations }: MinimalGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()
  const rotationRef = useRef(0)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const containerWidth = Math.min(width, window.innerWidth - 40)
    const containerHeight = Math.min(height, window.innerHeight - 100)
    const radius = Math.min(containerWidth, containerHeight) / 2.5

    canvas.width = containerWidth * dpr
    canvas.height = containerHeight * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = `${containerHeight}px`
    ctx.scale(dpr, dpr)

    const centerX = containerWidth / 2
    const centerY = containerHeight / 2

    // Simple continent data (rough approximations)
    const continents = [
      // North America
      ...Array.from({ length: 30 }, (_, i) => ({
        lat: 20 + (i % 6) * 8,
        lng: -130 + Math.floor(i / 6) * 15
      })),
      // South America
      ...Array.from({ length: 15 }, (_, i) => ({
        lat: -30 + (i % 5) * 10,
        lng: -75 + Math.floor(i / 5) * 10
      })),
      // Europe
      ...Array.from({ length: 12 }, (_, i) => ({
        lat: 45 + (i % 4) * 5,
        lng: 0 + Math.floor(i / 4) * 15
      })),
      // Africa
      ...Array.from({ length: 20 }, (_, i) => ({
        lat: -20 + (i % 5) * 10,
        lng: 0 + Math.floor(i / 5) * 15
      })),
      // Asia
      ...Array.from({ length: 35 }, (_, i) => ({
        lat: 20 + (i % 7) * 8,
        lng: 60 + Math.floor(i / 7) * 15
      })),
      // Australia
      ...Array.from({ length: 8 }, (_, i) => ({
        lat: -35 + (i % 4) * 8,
        lng: 120 + Math.floor(i / 4) * 15
      })),
    ]

    function latLngToXY(lat: number, lng: number, rotation: number) {
      const lambda = ((lng + rotation) * Math.PI) / 180
      const phi = (lat * Math.PI) / 180
      const cosPhi = Math.cos(phi)
      const x = centerX + radius * cosPhi * Math.sin(lambda)
      const y = centerY - radius * Math.sin(phi)
      const visible = Math.cos(lambda) * cosPhi > 0
      return { x, y, visible }
    }

    function render() {
      timeRef.current += 0.02
      ctx.clearRect(0, 0, containerWidth, containerHeight)

      // Draw globe background
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
      ctx.fillStyle = "#000000"
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw latitude/longitude grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
      ctx.lineWidth = 0.5
      for (let lat = -80; lat <= 80; lat += 20) {
        ctx.beginPath()
        for (let lng = -180; lng <= 180; lng += 5) {
          const point = latLngToXY(lat, lng, rotationRef.current)
          if (point.visible) {
            if (lng === -180) ctx.moveTo(point.x, point.y)
            else ctx.lineTo(point.x, point.y)
          }
        }
        ctx.stroke()
      }

      // Draw continents as dots
      ctx.fillStyle = "#2a2a2a"
      continents.forEach(continent => {
        const point = latLngToXY(continent.lat, continent.lng, rotationRef.current)
        if (point.visible) {
          ctx.beginPath()
          ctx.arc(point.x, point.y, 2, 0, 2 * Math.PI)
          ctx.fill()
        }
      })

      // Draw portfolio locations
      portfolioLocations.forEach((location, index) => {
        const [lng, lat] = location.coordinates
        const point = latLngToXY(lat, lng, rotationRef.current)

        if (!point.visible) return

        const pulse = Math.sin(timeRef.current + index * 0.5) * 0.5 + 0.5

        // Glow effect
        const glowRadius = 8 + pulse * 4
        const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, glowRadius)
        gradient.addColorStop(0, `rgba(255, 199, 0, ${0.8 * pulse})`)
        gradient.addColorStop(0.5, `rgba(255, 199, 0, ${0.4 * pulse})`)
        gradient.addColorStop(1, "rgba(255, 199, 0, 0)")
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(point.x, point.y, glowRadius, 0, 2 * Math.PI)
        ctx.fill()

        // Main marker
        ctx.fillStyle = "#FFC700"
        ctx.beginPath()
        ctx.arc(point.x, point.y, 3 + pulse * 2, 0, 2 * Math.PI)
        ctx.fill()

        // Label
        const angle = Math.atan2(point.y - centerY, point.x - centerX)
        const labelDistance = 50
        const labelX = point.x + Math.cos(angle) * labelDistance
        const labelY = point.y + Math.sin(angle) * labelDistance

        ctx.font = "11px monospace"
        const textAlign = Math.cos(angle) > 0 ? "left" : "right"
        const textX = textAlign === "left" ? labelX + 5 : labelX - 5
        const metrics = ctx.measureText(location.name)
        const textWidth = metrics.width
        const padding = 4

        const bgX = textAlign === "left" ? textX - padding / 2 : textX - textWidth - padding / 2
        const bgY = labelY - 8

        ctx.fillStyle = "rgba(0, 0, 0, 0.85)"
        ctx.strokeStyle = `rgba(255, 199, 0, ${0.5 + pulse * 0.3})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.roundRect(bgX, bgY, textWidth + padding, 16, 2)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = "#FFC700"
        ctx.textAlign = textAlign as CanvasTextAlign
        ctx.textBaseline = "middle"
        ctx.fillText(location.name, textX, labelY)
      })

      rotationRef.current += 0.3
      animationFrameRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [width, height, portfolioLocations])

  return (
    <div className="relative w-full">
      <canvas
        ref={canvasRef}
        className="w-full h-auto rounded-2xl bg-background"
        style={{ maxWidth: "100%", height: "auto" }}
      />
      <div className="absolute bottom-4 left-4 text-xs text-muted-foreground px-2 py-1 rounded-md bg-neutral-900">
        Global Portfolio Map
      </div>
    </div>
  )
}
