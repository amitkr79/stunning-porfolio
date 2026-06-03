'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import styles from './HeroSection.module.css'
import ParticleCanvas from '@/components/ParticleCanvas/ParticleCanvas'

const roles = ['Full-Stack Developer', 'UI/UX Designer', 'API Architect', 'Digital Craftsman']

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = [
      eyebrowRef.current,
      headlineRef.current,
      subRef.current,
      actionsRef.current,
    ]

    // Set initial hidden state immediately
    elements.forEach((el) => {
      if (!el) return
      el.style.opacity = '0'
      el.style.transform = 'translateY(30px)'
    })

    const startEntranceAnimation = () => {
      elements.forEach((el, i) => {
        if (!el) return
        setTimeout(() => {
          if (!el) return
          el.style.transition = `opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)`
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
        }, i * 120)
      })
    }

    // Check if the preloader has already finished in this session
    if ((window as any).__preloaderComplete) {
      startEntranceAnimation()
      return
    }

    const handlePreloaderComplete = () => {
      (window as any).__preloaderComplete = true
      startEntranceAnimation()
    }

    window.addEventListener('preloaderComplete', handlePreloaderComplete)

    // Safety fallback in case the event is missed (e.g. fast user interaction or page reload)
    const fallback = setTimeout(() => {
      if (!(window as any).__preloaderComplete) {
        handlePreloaderComplete()
      }
    }, 3500)

    return () => {
      window.removeEventListener('preloaderComplete', handlePreloaderComplete)
      clearTimeout(fallback)
    }
  }, [])

  return (
    <section className={styles.hero} aria-label="Hero">
      {/* Particle canvas background */}
      <div className={styles.canvasWrap} aria-hidden="true">
        <ParticleCanvas />
      </div>

      {/* Gradient fade at bottom */}
      <div className={styles.gradient} aria-hidden="true" />

      <div className={styles.content}>
        {/* Eyebrow */}
        <div className={styles.eyebrow} ref={eyebrowRef}>
          <span className={styles.available}>
            <span className={styles.availableDot} />
            Available for work
          </span>
          <span className={styles.divider} aria-hidden="true">—</span>
          <span className={styles.eyebrowText}>Based in India · Working globally</span>
        </div>

        {/* Main headline */}
        <h1 className={styles.headline} ref={headlineRef}>
          <span className={styles.headlineLine}>Crafting</span>
          <span className={`${styles.headlineLine} ${styles.headlineSerif}`}>
            <em>digital</em>
          </span>
          <span className={styles.headlineLine}>experiences</span>
          <span className={`${styles.headlineLine} ${styles.headlineOutline}`}>
            that matter.
          </span>
        </h1>

        {/* Sub */}
        <p className={styles.sub} ref={subRef}>
          Full-stack developer & designer turning ideas into pixel-perfect,
          high-performance products for startups and global brands.
        </p>

        {/* Actions */}
        <div className={styles.actions} ref={actionsRef}>
          <Link href="/#projects" className={styles.btnPrimary} id="hero-view-work">
            <span>View Work</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.btnOutline} id="hero-download-cv">
            Download CV
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollLine} />
      </div>

      {/* Bottom strip */}
      <div className={styles.strip} aria-hidden="true">
        {roles.map((role, i) => (
          <span key={i} className={styles.stripItem}>
            <span className={styles.stripDot}>✦</span>
            {role}
          </span>
        ))}
      </div>
    </section>
  )
}
