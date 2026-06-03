'use client'

import { useEffect, useState, useRef } from 'react'
import styles from './Preloader.module.css'
import AuraLogo from '@/components/AuraLogo/AuraLogo'


export default function Preloader() {
  const [percent, setPercent] = useState(0)
  const [isDone, setIsDone] = useState(false)
  const [isRendered, setIsRendered] = useState(true)
  const pathRef = useRef<SVGPathElement>(null)
  const [logoSize, setLogoSize] = useState(120)

  // Custom quadratic bezier curve coordinates for the curtain pull-up
  const animFrame = useRef<number>(0)
  const animStart = useRef<number | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => {
        setLogoSize(window.innerWidth <= 768 ? 68 : 110)
      }
      handleResize()
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    // Eased count up simulation
    let current = 0
    const duration = 1600 // ms
    const startTime = performance.now()

    const updateCounter = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing out quadratic to make counting slow down near 100%
      const easeProgress = 1 - Math.pow(1 - progress, 2)
      current = Math.floor(easeProgress * 100)
      setPercent(current)

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      } else {
        // Complete! Start exit animation
        setIsDone(true)
        startExitAnimation()
      }
    }

    requestAnimationFrame(updateCounter)

    return () => {
      if (animFrame.current) cancelAnimationFrame(animFrame.current)
    }
  }, [])

  const startExitAnimation = () => {
    const duration = 800 // ms
    const path = pathRef.current
    if (!path) return

    const animateExit = (now: number) => {
      if (!animStart.current) animStart.current = now
      const elapsed = now - animStart.current
      const progress = Math.min(elapsed / duration, 1)

      // Easing: cubic bezier approximation (anticipate then elastic pull-up)
      // Easing function: easeInOutCubic
      const t = progress
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

      // Y position of the bottom of the curtain (from 100 down to 0)
      const y = 100 - ease * 100

      // Curve offset (peaks at 50% progress, then returns to 0)
      const curvePeak = 25
      const curve = curvePeak * Math.sin(progress * Math.PI)

      // Construct the SVG path string:
      // M 0 0 : Move to top left
      // L 100 0 : Line to top right
      // L 100 y : Line to right y coordinate
      // Q 50 (y - curve) 0 y : Quadratic curve to left y coordinate, with control point at (50, y - curve)
      // Z : Close path back to top left
      const newD = `M 0 0 L 100 0 L 100 ${y} Q 50 ${y - curve} 0 ${y} Z`
      path.setAttribute('d', newD)

      if (progress < 1) {
        animFrame.current = requestAnimationFrame(animateExit)
      } else {
        setIsRendered(false)
        // Dispatch global event that preloader is complete to trigger entry animations
        window.dispatchEvent(new Event('preloaderComplete'))
      }
    }

    animFrame.current = requestAnimationFrame(animateExit)
  }

  if (!isRendered) return null

  return (
    <div className={`${styles.preloader} ${isDone ? styles.done : ''}`} aria-hidden="true">
      {/* Dynamic morphing curtain backdrop */}
      <svg className={styles.curtain} viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          ref={pathRef}
          d="M 0 0 L 100 0 L 100 100 Q 50 100 0 100 Z"
          fill="#0a0a0a"
        />
      </svg>

      {/* Content wrapper */}
      <div className={styles.content}>
        {/* Brand Logo Container */}
        {/* <div className={styles.logoWrap}>
          <AuraLogo size={logoSize} animated={true} />
        </div> */}

        {/* Brand Text Reveal */}
        <div className={styles.brandTitle}>
          <span>P</span>
          <span>O</span>
          <span>R</span>
          <span>T</span>
          <span>F</span>
          <span>O</span>
          <span>L</span>
          <span>I</span>
          <span>O</span>
        </div>


        {/* Counter */}
        <div className={styles.counterWrap}>
          <span className={styles.counter}>{percent}</span>
          <span className={styles.counterUnit}>%</span>
        </div>
      </div>
    </div>
  )
}
