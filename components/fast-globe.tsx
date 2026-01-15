"use client"

import { useEffect, useRef, useState } from "react"

interface Location {
  name: string
  coordinates: [number, number]
}

interface FastGlobeProps {
  width?: number
  height?: number
  portfolioLocations: Location[]
}

export default function FastGlobe({ width = 900, height = 600, portfolioLocations }: FastGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()
  const rotationRef = useRef(0)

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

    // Generate dense continent dots for better appearance
    const generateContinentDots = () => {
      const dots: Array<[number, number]> = []

      // North America (more dense coverage)
      for (let lat = 15; lat < 75; lat += 3) {
        for (let lng = -170; lng < -50; lng += 3) {
          // Create irregular edges
          if (Math.random() > 0.1) {
            dots.push([lat, lng])
          }
        }
      }

      // South America
      for (let lat = -55; lat < 13; lat += 3) {
        for (let lng = -82; lng < -35; lng += 3) {
          if (Math.random() > 0.1) {
            dots.push([lat, lng])
          }
        }
      }

      // Europe
      for (let lat = 36; lat < 71; lat += 2.5) {
        for (let lng = -10; lng < 40; lng += 2.5) {
          if (Math.random() > 0.05) {
            dots.push([lat, lng])
          }
        }
      }

      // Africa
      for (let lat = -35; lat < 37; lat += 3) {
        for (let lng = -20; lng < 52; lng += 3) {
          if (Math.random() > 0.1) {
            dots.push([lat, lng])
          }
        }
      }

      // Asia (large continent)
      for (let lat = 10; lat < 75; lat += 3) {
        for (let lng = 40; lng < 150; lng += 3) {
          if (Math.random() > 0.1) {
            dots.push([lat, lng])
          }
        }
      }

      // Australia
      for (let lat = -45; lat < -10; lat += 3) {
        for (let lng = 110; lng < 155; lng += 3) {
          if (Math.random() > 0.15) {
            dots.push([lat, lng])
          }
        }
      }

      return dots
    }

    const continentDots = generateContinentDots()

    function latLngToXY(lat: number, lng: number, rotation: number): { x: number; y: number; visible: boolean } {
      const lambda = ((lng + rotation) * Math.PI) / 180
      const phi = (lat * Math.PI) / 180

      const cosPhi = Math.cos(phi)
      const x = centerX + radius * cosPhi * Math.sin(lambda)
      const y = centerY - radius * Math.sin(phi)

      const visible = Math.cos(lambda) * cosPhi > 0

      return { x, y, visible }
    }

    function drawContinents(rotation: number) {
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 1
      ctx.fillStyle = "#1a1a1a"

      Object.values(continents).forEach((continent) => {
        const points = continent.map(([lat, lng]) => latLngToXY(lat, lng, rotation))
        const visiblePoints = points.filter(p => p.visible)

        if (visiblePoints.length < 2) return

        ctx.beginPath()
        ctx.moveTo(visiblePoints[0].x, visiblePoints[0].y)
        visiblePoints.forEach(point => {
          ctx.lineTo(point.x, point.y)
        })
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
      })
    }

    function drawMarkers(rotation: number, time: number) {
      portfolioLocations.forEach((location, index) => {
        const [lng, lat] = location.coordinates
        const point = latLngToXY(lat, lng, rotation)

        if (!point.visible) return

        const pulse = Math.sin(time * 0.002 + index * 0.5) * 0.5 + 0.5

        // Arrow line
        const angle = Math.atan2(point.y - centerY, point.x - centerX)
        const lineEndX = point.x + Math.cos(angle) * 60
        const lineEndY = point.y + Math.sin(angle) * 60

        ctx.beginPath()
        ctx.moveTo(point.x, point.y)
        ctx.lineTo(lineEndX, lineEndY)
        ctx.strokeStyle = `rgba(255, 199, 0, ${0.6 + pulse * 0.4})`
        ctx.lineWidth = 2
        ctx.stroke()

        // Marker glow
        const glowRadius = 8 + pulse * 4
        const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, glowRadius)
        gradient.addColorStop(0, `rgba(255, 199, 0, ${0.8 * pulse})`)
        gradient.addColorStop(0.5, `rgba(255, 199, 0, ${0.4 * pulse})`)
        gradient.addColorStop(1, "rgba(255, 199, 0, 0)")
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(point.x, point.y, glowRadius, 0, 2 * Math.PI)
        ctx.fill()

        // Marker dot
        ctx.fillStyle = "#FFC700"
        ctx.beginPath()
        ctx.arc(point.x, point.y, 4 + pulse * 2, 0, 2 * Math.PI)
        ctx.fill()

        // Label
        ctx.font = "12px monospace"
        const textAlign = Math.cos(angle) > 0 ? "left" : "right"
        const textX = textAlign === "left" ? lineEndX + 8 : lineEndX - 8
        const metrics = ctx.measureText(location.name)
        const textWidth = metrics.width
        const padding = 6

        const bgX = textAlign === "left" ? textX - padding / 2 : textX - textWidth - padding / 2
        const bgY = lineEndY - 10

        ctx.fillStyle = "rgba(0, 0, 0, 0.9)"
        ctx.strokeStyle = `rgba(255, 199, 0, ${0.5 + pulse * 0.3})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.roundRect(bgX, bgY, textWidth + padding, 20, 3)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = "#FFC700"
        ctx.textAlign = textAlign as CanvasTextAlign
        ctx.textBaseline = "middle"
        ctx.fillText(location.name, textX, lineEndY)
      })
    }

    function render(time: number) {
      ctx.clearRect(0, 0, containerWidth, containerHeight)

      // Globe background
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
      ctx.fillStyle = "#000000"
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      // Grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)"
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

      drawContinents(rotationRef.current)
      drawMarkers(rotationRef.current, time)

      rotationRef.current += 0.3
      animationFrameRef.current = requestAnimationFrame(render)
    }

    animationFrameRef.current = requestAnimationFrame(render)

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
