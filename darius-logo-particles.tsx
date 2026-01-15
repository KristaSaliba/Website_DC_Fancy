'use client'

import React, { useRef, useEffect, useState } from 'react'

export default function Component() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mousePositionRef = useRef({ x: 0, y: 0 })
  const isTouchingRef = useRef(false)
  const [isMobile, setIsMobile] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const isHoveringLogoRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const updateCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      setIsMobile(window.innerWidth < 768) // Set mobile breakpoint
    }

    updateCanvasSize()

    let particles: {
      x: number
      y: number
      baseX: number
      baseY: number
      size: number
      color: string
      scatteredColor: string
      life: number
      isGold: boolean
    }[] = []

    let textImageData: ImageData | null = null

    function createTextImage() {
      if (!ctx || !canvas) return 0

      ctx.fillStyle = 'white'
      ctx.save()

      const logoHeight = isMobile ? 90 : 180
      const scale = logoHeight / 100

      // Measure text first
      ctx.font = `600 ${30 * scale}px Playfair Display, Georgia, serif`
      const dariusWidth = ctx.measureText("DARIUS").width
      const cubedWidth = ctx.measureText("CUBED").width
      const textWidth = Math.max(dariusWidth, cubedWidth)

      // Calculate total width including cube and text
      const cubeWidth = 60 * scale
      const gap = 20 * scale
      const totalWidth = cubeWidth + gap + textWidth

      // Center the entire composition
      const startX = canvas.width / 2 - totalWidth / 2
      const startY = canvas.height / 2 - logoHeight / 2

      ctx.translate(startX, startY)
      ctx.scale(scale, scale)

      // Draw isometric cube - Top face
      ctx.fillStyle = "#f4d03f"
      ctx.beginPath()
      ctx.moveTo(30, 0)
      ctx.lineTo(60, 15)
      ctx.lineTo(30, 30)
      ctx.lineTo(0, 15)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw isometric cube - Left face
      ctx.fillStyle = "#c9a227"
      ctx.beginPath()
      ctx.moveTo(0, 15)
      ctx.lineTo(0, 45)
      ctx.lineTo(30, 60)
      ctx.lineTo(30, 30)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw isometric cube - Right face
      ctx.fillStyle = "#e6b800"
      ctx.beginPath()
      ctx.moveTo(30, 30)
      ctx.lineTo(30, 60)
      ctx.lineTo(60, 45)
      ctx.lineTo(60, 15)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw text
      ctx.fillStyle = "#f4d03f"
      ctx.font = "600 30px Playfair Display, Georgia, serif"
      ctx.textAlign = "start"
      ctx.letterSpacing = "4px"
      ctx.fillText("DARIUS", 80, 38)

      ctx.fillStyle = "#f4d03f"
      ctx.fillText("CUBED", 80, 72)
      
      ctx.restore()

      textImageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      return scale
    }

    function createParticle(scale: number) {
      if (!ctx || !canvas || !textImageData) return null

      const data = textImageData.data
      const particleGap = 2

      for (let attempt = 0; attempt < 100; attempt++) {
        const x = Math.floor(Math.random() * canvas.width)
        const y = Math.floor(Math.random() * canvas.height)

        if (data[(y * canvas.width + x) * 4 + 3] > 128) {
          const logoHeight = isMobile ? 90 : 180
          const cubeWidth = 60 * scale
          const textWidth = 270 * scale
          const gap = 20 * scale
          const totalWidth = cubeWidth + gap + textWidth
          const startX = canvas.width / 2 - totalWidth / 2
          const cubeEndX = startX + cubeWidth
          const isGoldLogo = x >= startX && x <= cubeEndX
          return {
            x: x,
            y: y,
            baseX: x,
            baseY: y,
            size: Math.random() * 1 + 0.5,
            color: 'white', 
            scatteredColor: isGoldLogo ? '#f4d03f' : '#ffffff',
            isGold: isGoldLogo,
            life: Math.random() * 100 + 50
          }
        }
      }

      return null
    }

    function createInitialParticles(scale: number) {
      const baseParticleCount = 7000 // Increased base count for higher density
      const particleCount = Math.floor(baseParticleCount * Math.sqrt((canvas.width * canvas.height) / (1920 * 1080)))
      for (let i = 0; i < particleCount; i++) {
        const particle = createParticle(scale)
        if (particle) particles.push(particle)
      }
    }

    let animationFrameId: number

    function animate(scale: number) {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'black'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const { x: mouseX, y: mouseY } = mousePositionRef.current
      const maxDistance = 240

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const dx = mouseX - p.x
        const dy = mouseY - p.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < maxDistance && (isTouchingRef.current || !('ontouchstart' in window))) {
          const force = (maxDistance - distance) / maxDistance
          const angle = Math.atan2(dy, dx)
          const moveX = Math.cos(angle) * force * 60
          const moveY = Math.sin(angle) * force * 60
          p.x = p.baseX - moveX
          p.y = p.baseY - moveY

          ctx.fillStyle = p.scatteredColor
        } else {
          p.x += (p.baseX - p.x) * 0.1
          p.y += (p.baseY - p.y) * 0.1
          ctx.fillStyle = isHoveringLogoRef.current ? '#f4d03f' : 'white'
        }

        ctx.fillRect(p.x, p.y, p.size, p.size)

        p.life--
        if (p.life <= 0) {
          const newParticle = createParticle(scale)
          if (newParticle) {
            particles[i] = newParticle
          } else {
            particles.splice(i, 1)
            i--
          }
        }
      }

      const baseParticleCount = 7000
      const targetParticleCount = Math.floor(baseParticleCount * Math.sqrt((canvas.width * canvas.height) / (1920 * 1080)))
      while (particles.length < targetParticleCount) {
        const newParticle = createParticle(scale)
        if (newParticle) particles.push(newParticle)
      }

      animationFrameId = requestAnimationFrame(() => animate(scale))
    }

    const scale = createTextImage()
    createInitialParticles(scale)
    animate(scale)

    const handleResize = () => {
      updateCanvasSize()
      const newScale = createTextImage()
      particles = []
      createInitialParticles(newScale)
    }

    const handleMove = (x: number, y: number) => {
      mousePositionRef.current = { x, y }

      // Check if mouse is over the logo area
      const logoHeight = isMobile ? 90 : 180
      const cubeWidth = 60 * scale
      const textWidth = 270 * scale
      const gap = 20 * scale
      const totalWidth = cubeWidth + gap + textWidth
      const startX = canvas.width / 2 - totalWidth / 2
      const startY = canvas.height / 2 - logoHeight / 2
      const endX = startX + totalWidth
      const endY = startY + logoHeight

      isHoveringLogoRef.current = x >= startX && x <= endX && y >= startY && y <= endY
    }

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY)
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        e.preventDefault()
        handleMove(e.touches[0].clientX, e.touches[0].clientY)
      }
    }

    const handleTouchStart = () => {
      isTouchingRef.current = true
    }

    const handleTouchEnd = () => {
      isTouchingRef.current = false
      mousePositionRef.current = { x: 0, y: 0 }
    }

    const handleMouseLeave = () => {
      if (!('ontouchstart' in window)) {
        mousePositionRef.current = { x: 0, y: 0 }
      }
    }

    window.addEventListener('resize', handleResize)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false })
    canvas.addEventListener('mouseleave', handleMouseLeave)
    canvas.addEventListener('touchstart', handleTouchStart)
    canvas.addEventListener('touchend', handleTouchEnd)

    return () => {
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      canvas.removeEventListener('touchstart', handleTouchStart)
      canvas.removeEventListener('touchend', handleTouchEnd)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isMobile])

  useEffect(() => {
    setShowButton(true)

    // Prefetch main-site to speed up transition
    if (typeof window !== 'undefined') {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = '/main-site';
      document.head.appendChild(link);
    }
  }, [])

  const handleEnter = () => {
    if (typeof window !== 'undefined') {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = '/main-site';
      document.head.appendChild(link);
    }
    window.location.href = '/main-site'
  }

  return (
    <div
      className="relative w-full h-dvh flex flex-col items-center justify-center bg-black cursor-pointer"
      onClick={handleEnter}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full absolute top-0 left-0 touch-none"
        aria-label="Interactive particle effect with DARIUS CUBED logo"
      />
      <div className="absolute bottom-[60px] text-center z-10 pointer-events-none">
        <p className="font-mono text-gray-400 text-base sm:text-lg md:text-xl mb-8">
          Welcome to DARIUS CUBED
        </p>
        <button
          onClick={handleEnter}
          className={`
            pointer-events-auto
            px-10 py-4
            bg-transparent
            border-2 border-[#f4d03f]
            text-[#f4d03f]
            font-mono
            text-base md:text-lg
            tracking-wider
            uppercase
            transition-all
            duration-500
            hover:bg-[#f4d03f]
            hover:text-black
            hover:shadow-lg
            hover:shadow-[#f4d03f]/50
            opacity-100 translate-y-0
          `}
        >
          Let's Build
        </button>
      </div>
    </div>
  )
}











