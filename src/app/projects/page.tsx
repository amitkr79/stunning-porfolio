'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { projects } from '@/lib/projects'
import styles from './projects.module.css'

export default function ProjectsDirectory() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline()

      tl.fromTo(
        `.${styles.label}`,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
        .fromTo(
          `.${styles.headline}`,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          `.${styles.row}`,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power4.out', stagger: 0.15 },
          '-=0.5'
        )
    },
    { scope: containerRef }
  )

  return (
    <div className={styles.projectsWrapper} ref={containerRef}>
      <div className={styles.container}>
        
        {/* Header */}
        <header className={styles.header}>
          <span className={styles.label}>
            <span className={styles.labelDot}>✦</span>
            Index Directory
          </span>
          <h1 className={styles.headline}>
            All selected<br />
            <em className={styles.headlineItalic}>case studies</em>
          </h1>
        </header>

        {/* Directory List */}
        <div className={styles.list}>
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={styles.row}
              style={{ '--project-color': project.color } as React.CSSProperties}
              data-cursor-hover
            >
              <div className={styles.rowBg} />
              <div className={styles.rowContent}>
                <span className={styles.num}>0{i + 1}</span>
                <div className={styles.title}>
                  {project.title}
                  <span className={styles.desc}>{project.description}</span>
                </div>
                <span className={styles.category}>{project.category}</span>
                <div className={styles.arrow}>
                  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer info link */}
        <footer className={styles.footer}>
          <span className={styles.footerText}>
            Want to start a custom engineering task?
          </span>
          <Link href="/contact" className={styles.footerLink} data-cursor-hover>
            Get in Touch ↗
          </Link>
        </footer>

      </div>
    </div>
  )
}
