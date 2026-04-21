'use client'

import {useEffect, useRef, useState} from 'react'

export default function AdvancedCursor() {
  const [dotPos, setDotPos] = useState({x: 0, y: 0})
  const [ringPos, setRingPos] = useState({x: 0, y: 0})
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  
  const ringRef = useRef({x: 0, y: 0})
  const animationRef = useRef<number>()

  useEffect(() => {
    // Smooth ring following with lerp
    const animateRing = () => {
      ringRef.current.x += (dotPos.x - ringRef.current.x) * 0.2
      ringRef.current.y += (dotPos.y - ringRef.current.y) * 0.2
      setRingPos({x: ringRef.current.x, y: ringRef.current.y})
      animationRef.current = requestAnimationFrame(animateRing)
    }
    animationRef.current = requestAnimationFrame(animateRing)
    
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [dotPos])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setDotPos({x: e.clientX, y: e.clientY})
      setIsVisible(true)
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    // Detect hoverable elements
    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const hoverable = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')
      setIsHovering(!!hoverable)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mousemove', handleHover)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mousemove', handleHover)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [])

  // Don't render on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) {
    return null
  }

  const classes = (base: string) => {
    let c = base
    if (isHovering) c += ' hover'
    if (isClicking) c += ' clicking'
    return c
  }

  return (
    <>
      {/* Outer ring - follows with smooth delay */}
      <div
        className={classes('cursor-ring hidden md:block')}
        style={{
          left: ringPos.x,
          top: ringPos.y,
          opacity: isVisible ? 1 : 0
        }}
      />
      
      {/* Inner dot - precise, follows cursor exactly */}
      <div
        className={classes('cursor-dot hidden md:block')}
        style={{
          left: dotPos.x,
          top: dotPos.y,
          opacity: isVisible ? 1 : 0
        }}
      />
    </>
  )
}
