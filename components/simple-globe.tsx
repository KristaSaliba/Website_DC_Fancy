"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Sphere, Html } from "@react-three/drei"
import { useRef, useState, useMemo } from "react"
import * as THREE from "three"

interface Location {
  name: string
  lat: number
  lng: number
}

interface SimpleGlobeProps {
  locations?: Location[]
}

function Marker({ position, label, color = "#FFC700" }: { position: [number, number, number]; label: string; color?: string }) {
  const [hovered, setHovered] = useState(false)
  const markerRef = useRef<THREE.Mesh>(null)
  const lineRef = useRef<THREE.Line>(null)

  useFrame((state) => {
    if (markerRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.5 + 0.5
      const scale = 1 + pulse * 0.3
      markerRef.current.scale.setScalar(scale)
    }

    if (lineRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.5 + 0.5
      const material = lineRef.current.material as THREE.LineBasicMaterial
      material.opacity = 0.4 + pulse * 0.3
    }
  })

  // Calculate direction for arrow
  const [x, y, z] = position
  const length = Math.sqrt(x * x + y * y + z * z)
  const normalizedX = x / length
  const normalizedY = y / length
  const normalizedZ = z / length

  // Extend line outward
  const lineEnd: [number, number, number] = [
    normalizedX * 1.3,
    normalizedY * 1.3,
    normalizedZ * 1.3,
  ]

  const linePoints = [
    new THREE.Vector3(...position),
    new THREE.Vector3(...lineEnd),
  ]

  const lineGeometry = new THREE.BufferGeometry().setFromPoints(linePoints)

  return (
    <group>
      {/* Connecting line (arrow) */}
      <primitive object={new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.6 }))} ref={lineRef} />

      {/* Pulsing marker */}
      <mesh
        ref={markerRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* Glow effect */}
      <mesh position={position}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent={true}
          opacity={0.3}
        />
      </mesh>

      {/* Label */}
      <Html position={lineEnd} distanceFactor={6} style={{ pointerEvents: 'none' }}>
        <div className="bg-black/90 text-yellow-400 px-3 py-1.5 rounded-md text-xs whitespace-nowrap border border-yellow-400/50 font-mono shadow-lg">
          {label}
        </div>
      </Html>
    </group>
  )
}

function ContinentShape({ points, color = "#1a1a1a" }: { points: [number, number, number][]; color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  const shape = useMemo(() => {
    const vertices = new Float32Array(points.flat())
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
    return geometry
  }, [points])

  return (
    <points ref={meshRef} geometry={shape}>
      <pointsMaterial size={0.015} color={color} sizeAttenuation={true} />
    </points>
  )
}

function Globe({ locations }: { locations: Location[] }) {
  const globeRef = useRef<THREE.Mesh>(null)

  // Convert lat/lng to 3D coordinates
  const latLngToVector3 = (lat: number, lng: number, radius = 1) => {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)

    const x = -(radius * Math.sin(phi) * Math.cos(theta))
    const z = radius * Math.sin(phi) * Math.sin(theta)
    const y = radius * Math.cos(phi)

    return [x, y, z] as [number, number, number]
  }

  // Generate continent-like points
  const continentPoints = useMemo(() => {
    const points: [number, number, number][] = []

    // North America
    for (let lat = 15; lat < 75; lat += 2) {
      for (let lng = -170; lng < -50; lng += 2) {
        points.push(latLngToVector3(lat, lng, 1.005))
      }
    }

    // Europe
    for (let lat = 35; lat < 71; lat += 2) {
      for (let lng = -10; lng < 40; lng += 2) {
        points.push(latLngToVector3(lat, lng, 1.005))
      }
    }

    // Asia
    for (let lat = 10; lat < 75; lat += 2) {
      for (let lng = 40; lng < 150; lng += 2) {
        points.push(latLngToVector3(lat, lng, 1.005))
      }
    }

    // Africa
    for (let lat = -35; lat < 37; lat += 2) {
      for (let lng = -20; lng < 52; lng += 2) {
        points.push(latLngToVector3(lat, lng, 1.005))
      }
    }

    // South America
    for (let lat = -55; lat < 13; lat += 2) {
      for (let lng = -82; lng < -35; lng += 2) {
        points.push(latLngToVector3(lat, lng, 1.005))
      }
    }

    // Australia
    for (let lat = -45; lat < -10; lat += 2) {
      for (let lng = 110; lng < 155; lng += 2) {
        points.push(latLngToVector3(lat, lng, 1.005))
      }
    }

    return points
  }, [])

  return (
    <>
      {/* Main Globe */}
      <Sphere ref={globeRef} args={[1, 64, 64]}>
        <meshStandardMaterial
          color="#0a0a0a"
          metalness={0.4}
          roughness={0.7}
        />
      </Sphere>

      {/* Continents */}
      <ContinentShape points={continentPoints} color="#2a2a2a" />

      {/* Wireframe overlay */}
      <Sphere args={[1.003, 32, 32]}>
        <meshBasicMaterial
          color="#ffffff"
          wireframe={true}
          transparent={true}
          opacity={0.12}
        />
      </Sphere>

      {/* Location markers */}
      {locations.map((location, index) => (
        <Marker
          key={index}
          position={latLngToVector3(location.lat, location.lng, 1.04)}
          label={location.name}
        />
      ))}
    </>
  )
}

export default function SimpleGlobe({ locations = [] }: SimpleGlobeProps) {
  return (
    <div className="w-full h-[600px] rounded-2xl bg-black border border-white/10 relative overflow-hidden">
      <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Globe locations={locations} />
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={1.5}
          maxDistance={4}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
      </Canvas>
      <div className="absolute bottom-4 left-4 text-xs text-muted-foreground px-2 py-1 rounded-md bg-neutral-900">
        Drag to rotate • Scroll to zoom
      </div>
    </div>
  )
}
