'use client'

import { use, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import { getProjectBySlug } from '@/lib/projects'
import ScreenshotShowcase from '@/components/ProjectShowcase/ScreenshotShowcase'

import styles from './page.module.css'

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ProjectDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const slug = resolvedParams.slug
  const router = useRouter()
  const pageContainerRef = useRef<HTMLDivElement>(null)
  const heroShowcaseRef = useRef<HTMLDivElement>(null)
  const nextSectionRef = useRef<HTMLElement>(null)

  // central database fetching
  const project = getProjectBySlug(slug)




  // Redirect if slug is invalid
  useEffect(() => {
    if (!project) {
      router.push('/#projects')
    }
  }, [project, router])

  // Mouse move tracker on specification cards for modern hovering glows
  useEffect(() => {
    if (!project) return
    const cards = document.querySelectorAll(`.${styles.specCard}`)
    const handleMouseMove = (e: Event) => {
      const mouseEvent = e as MouseEvent
      const card = e.currentTarget as HTMLElement
      const rect = card.getBoundingClientRect()
      const x = mouseEvent.clientX - rect.left
      const y = mouseEvent.clientY - rect.top
      card.style.setProperty('--mouse-x', `${x}px`)
      card.style.setProperty('--mouse-y', `${y}px`)
    }

    cards.forEach(card => {
      card.addEventListener('mousemove', handleMouseMove)
    })

    return () => {
      cards.forEach(card => {
        card.removeEventListener('mousemove', handleMouseMove)
      })
    }
  }, [project])

  // GSAP Animations
  useGSAP(
    () => {
      if (!project) return

      // --- 1. Page Entrance Animations ---
      const entranceTl = gsap.timeline()
      
      entranceTl
        .fromTo(
          `.${styles.label}`,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
        )
        .fromTo(
          `.${styles.titleChar}`,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out', stagger: 0.03 },
          '-=0.4'
        )
        .fromTo(
          `.${styles.subtitle}`,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          `.${styles.metaBlock}`,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 },
          '-=0.6'
        )

      // --- 2. ScrollTrigger Hero Showcase Container Scaling ---
      if (heroShowcaseRef.current) {
        gsap.fromTo(
          heroShowcaseRef.current,
          { width: '80%', borderRadius: '24px' },
          {
            width: '100%',
            borderRadius: '0px',
            scrollTrigger: {
              trigger: `.${styles.heroShowcaseSection}`,
              start: 'top bottom',
              end: 'center 40%',
              scrub: 1,
            },
          }
        )
      }

      // --- 3. ScrollTrigger Narrative Text Reveal ---
      gsap.fromTo(
        `.${styles.narrativeLeft} > *`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: `.${styles.narrativeSection}`,
            start: 'top 80%',
          },
        }
      )

      gsap.fromTo(
        `.${styles.narrativeRight} > *`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: `.${styles.narrativeSection}`,
            start: 'top 75%',
          },
        }
      )

      // --- 4. ScrollTrigger Specs Section Cards Reveal ---
      gsap.fromTo(
        `.${styles.specCard}`,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: `.${styles.specsSection}`,
            start: 'top 80%',
          },
        }
      )
    },
    { dependencies: [project], scope: pageContainerRef }
  )

  if (!project) return null



  // Manually split title characters for stunning kinetic loading reveals
  const titleChars = project.title.split('')

  return (
    <div className={styles.pageWrapper} ref={pageContainerRef}>
      
      {/* Back Button */}
      <Link href="/#projects" className={styles.backBtn} data-cursor-hover>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M13 8H3M7 12L3 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Work
      </Link>

      {/* Hero Header Section */}
      <section className={styles.hero} aria-label="Project Header">
        <div className={styles.container}>
          <div className={styles.headerWrap}>
            <span className={styles.label}>
              <span className={styles.labelDot}>✦</span>
              {project.category}
            </span>
            <h1 className={styles.title} aria-label={project.title}>
              {titleChars.map((char, index) => (
                <span
                  key={index}
                  className={styles.titleChar}
                  style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                >
                  {char}
                </span>
              ))}
            </h1>
            <p className={styles.subtitle}>{project.subtitle}</p>
          </div>

          {/* Project Details Meta Matrix */}
          <div className={styles.metaGrid}>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Client</span>
              <span className={styles.metaVal}>{project.client}</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Year</span>
              <span className={styles.metaVal}>{project.year}</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Role</span>
              <span className={styles.metaVal}>{project.category}</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Deliverables</span>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.metaLink} data-cursor-hover>
                Live Demo ↗
              </a>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.metaLink} data-cursor-hover>
                Repository ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Scaling Interactive Showcase Wrapper */}
      <section className={styles.heroShowcaseSection} aria-label="Visual Sandbox Container">
        <div className={styles.showcaseOuter} ref={heroShowcaseRef}>
          <ScreenshotShowcase project={project} />
        </div>
      </section>



      {/* Dual Column Strategy / Narrative Layout */}
      <section className={styles.narrativeSection} aria-label="Concept Narrative">
        <div className={styles.container}>
          <div className={styles.narrativeGrid}>
            <div className={styles.narrativeLeft}>
              <span className={styles.sectionNum}>01 / CONCEPT</span>
              <h2 className={styles.narrativeTitle}>{project.narrativeTitle}</h2>
            </div>
            <div className={styles.narrativeRight}>
              <p className={styles.bodyLarge}>{project.narrativeP1}</p>
              <p className={styles.bodyRegular}>{project.narrativeP2}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Engineering Benchmarks (Highlight specs) */}
      <section className={styles.specsSection} aria-label="Core Engineering Benchmarks">
        <div className={styles.container}>
          <h3 className={styles.featureTitle}>Core Engineering Benchmarks</h3>
          
          <div className={styles.specsGrid}>
            {project.features.map((feat, i) => (
              <div key={i} className={styles.specCard} data-cursor-hover>
                <div className={styles.specCardContent}>
                  <span className={styles.specNumber}>0{i + 1}</span>
                  <h4 className={styles.specTitle}>{feat.title}</h4>
                  <p className={styles.specDesc}>{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Magnetic Bottom Link to Next Project */}
      <section
        ref={nextSectionRef}
        className={styles.nextSection}
        style={{ '--project-color': project.color } as React.CSSProperties}
        aria-label="Next Case Study Link"
        onClick={() => router.push(`/projects/${project.nextSlug}`)}
      >
        <div className={styles.nextBg} />
        <Link href={`/projects/${project.nextSlug}`} className={styles.nextLink} data-cursor-hover onClick={(e) => e.preventDefault()}>
          <div className={styles.nextContent}>
            <span className={styles.nextLabel}>
              ✦ Next Project
            </span>
            <span className={styles.nextTitle}>
              {project.nextTitle}
            </span>
            <div className={styles.nextArrow}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </Link>
      </section>

    </div>
  )
}
