"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"
import { feature } from "topojson-client"
import { Button } from "@/components/ui/button"

interface GeoFeature {
  type: string
  geometry: any
  properties: any
}

function interpolateProjection(raw0: any, raw1: any) {
  const mutate: any = d3.geoProjectionMutator((t: number) => (x: number, y: number) => {
    const [x0, y0] = raw0(x, y)
    const [x1, y1] = raw1(x, y)
    return [x0 + t * (x1 - x0), y0 + t * (y1 - y0)]
  })
  let t = 0
  return Object.assign((mutate as any)(t), {
    alpha(_: number) {
      return arguments.length ? (mutate as any)((t = +_)) : t
    },
  })
}

export function GlobeToMapTransform() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [progress, setProgress] = useState([0])
  const [worldData, setWorldData] = useState<GeoFeature[]>([])
  const [rotation, setRotation] = useState([0, 0])
  const [translation, setTranslation] = useState([0, 0])
  const [isDragging, setIsDragging] = useState(false)
  const [lastMouse, setLastMouse] = useState([0, 0])

  const width = 800
  const height = 500

  // Portfolio locations
  const portfolioLocations = [
    { name: "Switzerland", coordinates: [8.2275, 46.8182] },
    { name: "Galway", coordinates: [-9.0568, 53.2707] },
    { name: "Dublin", coordinates: [-6.2603, 53.3498] },
    { name: "Malta", coordinates: [14.3754, 35.9375] },
    { name: "San Francisco", coordinates: [-122.4194, 37.7749] },
    { name: "Delaware", coordinates: [-75.5277, 39.3185] },
  ]

  // Load world data
  useEffect(() => {
    const loadWorldData = async () => {
      try {
        const response = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
        const world: any = await response.json()
        const countries = feature(world, world.objects.countries).features
        setWorldData(countries)
      } catch (error) {
        console.error("Error loading world data:", error)
        // Fallback: create a simple world outline
        const fallbackData = [
          {
            type: "Feature",
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [-180, -90],
                  [180, -90],
                  [180, 90],
                  [-180, 90],
                  [-180, -90],
                ],
              ],
            },
            properties: {},
          },
        ]
        setWorldData(fallbackData)
      }
    }

    loadWorldData()
  }, [])

  const handleMouseDown = (event: React.MouseEvent) => {
    setIsDragging(true)
    const rect = svgRef.current?.getBoundingClientRect()
    if (rect) {
      setLastMouse([event.clientX - rect.left, event.clientY - rect.top])
    }
  }

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging) return

    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect) return

    const currentMouse = [event.clientX - rect.left, event.clientY - rect.top]
    const dx = currentMouse[0] - lastMouse[0]
    const dy = currentMouse[1] - lastMouse[1]

    const t = progress[0] / 100

    if (t < 0.5) {
      // Globe mode - rotate
      const sensitivity = 0.5
      setRotation((prev) => [prev[0] + dx * sensitivity, Math.max(-90, Math.min(90, prev[1] - dy * sensitivity))])
    } else {
      // Map mode - rotate the projection
      const sensitivityMap = 0.25
      setRotation((prev) => [prev[0] + dx * sensitivityMap, Math.max(-90, Math.min(90, prev[1] - dy * sensitivityMap))])
    }

    setLastMouse(currentMouse)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Initialize and update visualization
  useEffect(() => {
    if (!svgRef.current || worldData.length === 0) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    const t = progress[0] / 100
    const alpha = Math.pow(t, 0.5)

    const scale = d3.scaleLinear().domain([0, 1]).range([200, 120])
    const baseRotate = d3.scaleLinear().domain([0, 1]).range([0, 0])

    const projection = interpolateProjection(d3.geoOrthographicRaw, d3.geoEquirectangularRaw)
      .scale(scale(alpha))
      .translate([width / 2 + translation[0], height / 2 + translation[1]])
      .rotate([baseRotate(alpha) + rotation[0], rotation[1]])
      .precision(0.1)

    projection.alpha(alpha)

    const path = d3.geoPath(projection)

    // Add graticule
    try {
      const graticule = d3.geoGraticule()
      const graticulePath = path(graticule())
      if (graticulePath) {
        svg
          .append("path")
          .datum(graticule())
          .attr("d", graticulePath)
          .attr("fill", "none")
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 0.5)
          .attr("opacity", 0.2)
      }
    } catch (error) {
      console.error("Error creating graticule:", error)
    }

    // Add countries
    svg
      .selectAll(".country")
      .data(worldData)
      .enter()
      .append("path")
      .attr("class", "country")
      .attr("d", (d) => {
        try {
          const pathString = path(d as any)
          if (!pathString) return ""
          if (typeof pathString === "string" && (pathString.includes("NaN") || pathString.includes("Infinity"))) {
            return ""
          }
          return pathString
        } catch (error) {
          return ""
        }
      })
      .attr("fill", "#1a1a1a")
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 0.5)
      .attr("opacity", 1.0)
      .style("visibility", function () {
        const pathData = d3.select(this).attr("d")
        return pathData && pathData.length > 0 && !pathData.includes("NaN") ? "visible" : "hidden"
      })

    // Draw sphere outline
    try {
      const sphereOutline = path({ type: "Sphere" })
      if (sphereOutline) {
        svg
          .append("path")
          .datum({ type: "Sphere" })
          .attr("d", sphereOutline)
          .attr("fill", "none")
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 2)
          .attr("opacity", 1.0)
      }
    } catch (error) {
      console.error("Error creating sphere outline:", error)
    }

    // Add portfolio location markers
    portfolioLocations.forEach((location) => {
      const coords = projection(location.coordinates as [number, number])
      if (!coords) return

      const [x, y] = coords

      // Check if location is visible (for globe mode)
      const distance = d3.geoDistance(
        location.coordinates as [number, number],
        projection.invert?.([width / 2, height / 2]) || [0, 0]
      )
      const isVisible = t > 0.5 || distance < Math.PI / 2 // Always visible in map mode

      if (!isVisible) return

      // Create a group for this marker
      const markerGroup = svg.append("g").attr("class", "portfolio-marker")

      // Draw the marker dot
      markerGroup
        .append("circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 4)
        .attr("fill", "#FFC700")
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 1.5)

      // Draw pulsing outer ring
      markerGroup
        .append("circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 8)
        .attr("fill", "none")
        .attr("stroke", "#FFC700")
        .attr("stroke-width", 1.5)
        .attr("opacity", 0.6)

      // Calculate label position (push labels outward)
      const centerX = width / 2
      const centerY = height / 2
      const dx = x - centerX
      const dy = y - centerY
      let angle = Math.atan2(dy, dx)

      // Special positioning for Galway to avoid overlap with Dublin
      if (location.name === "Galway") {
        angle = angle - Math.PI / 3 // Rotate the angle to position it differently
      }

      const labelDistance = 60
      const labelX = x + Math.cos(angle) * labelDistance
      const labelY = y + Math.sin(angle) * labelDistance

      // Draw connecting line (arrow)
      const lineStartDistance = 12
      const lineStartX = x + Math.cos(angle) * lineStartDistance
      const lineStartY = y + Math.sin(angle) * lineStartDistance

      markerGroup
        .append("line")
        .attr("x1", lineStartX)
        .attr("y1", lineStartY)
        .attr("x2", labelX)
        .attr("y2", labelY)
        .attr("stroke", "#FFC700")
        .attr("stroke-width", 1.5)
        .attr("opacity", 0.8)

      // Draw arrow head
      const arrowSize = 5
      markerGroup
        .append("polygon")
        .attr("points", () => {
          const x1 = labelX - arrowSize * Math.cos(angle - Math.PI / 6)
          const y1 = labelY - arrowSize * Math.sin(angle - Math.PI / 6)
          const x2 = labelX
          const y2 = labelY
          const x3 = labelX - arrowSize * Math.cos(angle + Math.PI / 6)
          const y3 = labelY - arrowSize * Math.sin(angle + Math.PI / 6)
          return `${x1},${y1} ${x2},${y2} ${x3},${y3}`
        })
        .attr("fill", "#FFC700")
        .attr("opacity", 0.8)

      // Add label background
      const textAlign = Math.cos(angle) > 0 ? "start" : "end"
      const textX = textAlign === "start" ? labelX + 8 : labelX - 8

      const text = markerGroup
        .append("text")
        .attr("x", textX)
        .attr("y", labelY)
        .attr("text-anchor", textAlign)
        .attr("dominant-baseline", "middle")
        .attr("font-size", "12px")
        .attr("font-family", "monospace")
        .attr("fill", "#FFC700")
        .attr("font-weight", "500")
        .text(location.name)

      // Add background rect behind text
      const bbox = (text.node() as SVGTextElement)?.getBBox()
      if (bbox) {
        markerGroup
          .insert("rect", "text")
          .attr("x", bbox.x - 4)
          .attr("y", bbox.y - 2)
          .attr("width", bbox.width + 8)
          .attr("height", bbox.height + 4)
          .attr("fill", "rgba(0, 0, 0, 0.8)")
          .attr("stroke", "#FFC700")
          .attr("stroke-width", 1)
          .attr("rx", 3)
          .attr("opacity", 0.9)
      }
    })
  }, [worldData, progress, rotation, translation, portfolioLocations])

  const handleAnimate = () => {
    if (isAnimating) return

    setIsAnimating(true)
    const startProgress = progress[0]
    const endProgress = startProgress === 0 ? 100 : 0
    const duration = 2000

    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const t = Math.min(elapsed / duration, 1)

      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
      const currentProgress = startProgress + (endProgress - startProgress) * eased

      setProgress([currentProgress])

      if (t < 1) {
        requestAnimationFrame(animate)
      } else {
        setIsAnimating(false)
      }
    }

    animate()
  }

  const handleReset = () => {
    setRotation([0, 0])
    setTranslation([0, 0])
  }

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full border rounded-lg bg-black border-border/50 cursor-grab active:cursor-grabbing"
        preserveAspectRatio="xMidYMid meet"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      />
      <div className="absolute bottom-4 right-4 flex gap-2 z-10">
        <Button
          onClick={handleAnimate}
          disabled={isAnimating}
          className="cursor-pointer min-w-[120px] rounded bg-primary hover:bg-primary/90 text-background font-mono"
        >
          {isAnimating ? "Animating..." : progress[0] === 0 ? "Unroll Globe" : "Roll to Globe"}
        </Button>
        <Button
          onClick={handleReset}
          variant="outline"
          className="cursor-pointer min-w-[80px] font-mono border-border/50 hover:bg-background/80 rounded"
        >
          Reset
        </Button>
      </div>
    </div>
  )
}
