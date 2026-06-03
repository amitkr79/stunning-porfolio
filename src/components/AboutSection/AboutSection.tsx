'use client'

import { useEffect, useRef } from 'react'
import styles from './AboutSection.module.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SkillsStorySection from '@/components/SkillsStorySection/SkillsStorySection'
import DeveloperAvatar from '@/components/DeveloperAvatar/DeveloperAvatar'

const stats = [
  { number: '2+', label: 'Years Experience' },
  { number: '10+', label: 'Projects Shipped' },
  { number: '6+', label: 'Happy Clients' },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([])
  const imageWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 1. Existing IntersectionObserver for reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            numberRefs.current.forEach((el, i) => {
              if (!el) return
              const target = stats[i].number
              const isPlus = target.endsWith('+')
              const num = parseInt(target)
              let start = 0
              const duration = 1800
              const step = duration / num
              const timer = setInterval(() => {
                start++
                el.textContent = start + (isPlus ? '+' : '')
                if (start >= num) clearInterval(timer)
              }, step)
            })

            entry.target.querySelectorAll('[data-reveal]').forEach((el, i) => {
              setTimeout(() => {
                ; (el as HTMLElement).style.opacity = '1'
                  ; (el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 100)
            })

            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    // 2. Setup GSAP ScrollTrigger for Parallax Depth
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 769px)', () => {
        // Image Parallax - moves slightly slower than scroll on Desktop only
        if (imageWrapRef.current) {
          gsap.to(imageWrapRef.current, {
            y: 80,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          })
        }
      })
    }, sectionRef) // scope context to section

    return () => {
      observer.disconnect()
      ctx.revert() // Cleanup GSAP
    }
  }, [])

  return (
    <>
      <section id="about" className={styles.about} ref={sectionRef} aria-label="About">
        <div className={styles.container}>
          <div className={styles.labelWrap} data-reveal style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}>
            <span className={styles.label}>
              <span className={styles.labelDot}>✦</span>
              About me
            </span>
          </div>

          <div className={styles.grid}>
            {/* Left: 3D WebGL Prism Canvas */}
            <div
              className={styles.imageWrap}
              ref={imageWrapRef}
              data-reveal
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s' }}
            >
              <div className={styles.imageBg} aria-hidden="true" />
              <div className={styles.imageInner}>
                <div className={styles.profileCard} aria-label="Amit Kumar Profile Card">

                  {/* Glowing 3D-feeling geometric profile backdrop */}
                  <div className={styles.avatarGlow} />

                  {/* Premium Animated Developer SVG Portrait */}
                  <div className={styles.avatarWrap}>
                    <DeveloperAvatar />
                  </div>

                  {/* Elegant typography profile caption */}
                  <div className={styles.profileCaption}>
                    <h3 className={styles.profileName}>Amit Kumar</h3>
                    <p className={styles.profileRole}>Full-Stack Architect</p>
                  </div>

                  {/* Keep the coordinate grid overlay for a high-end technical drafting interface vibe */}
                  <div className={styles.coordinateGrid} style={{ zIndex: 20 }} aria-hidden="true">
                    <span className={`${styles.cornerTick} ${styles.topL}`} />
                    <span className={`${styles.cornerTick} ${styles.topR}`} />
                    <span className={`${styles.cornerTick} ${styles.botL}`} />
                    <span className={`${styles.cornerTick} ${styles.botR}`} />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Intro Text */}
            <div className={styles.content}>
              <h2
                className={styles.headline}
                data-reveal
                style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s' }}
              >
                Architecting secure and<br />
                <em className={styles.headlineItalic}>intelligent systems</em>
              </h2>

              <p
                className={styles.text}
                data-reveal
                style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s' }}
              >
                I&apos;m Amit Kumar, a full-stack engineer specializing in connecting scalable backend services with fluid user experiences. I design highly responsive interfaces and performant data engines, integrating artificial intelligence components into modern microservices.
              </p>

              <div
                className={styles.stats}
                data-reveal
                style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 0.35s' }}
              >
                {stats.map((stat, i) => (
                  <div key={stat.label} className={styles.stat}>
                    <span
                      className={styles.statNumber}
                      ref={(el) => { numberRefs.current[i] = el }}
                    >
                      {stat.number}
                    </span>
                    <span className={styles.statLabel}>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Render the immersive Skills Storyteller Section as a distinct cinematic experience */}
      <SkillsStorySection />
    </>
  )
}
