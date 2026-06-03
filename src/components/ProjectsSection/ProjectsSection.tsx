'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import styles from './ProjectsSection.module.css'

import { projects } from '@/lib/projects'

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-reveal]').forEach((el, i) => {
              setTimeout(() => {
                ; (el as HTMLElement).style.opacity = '1'
                  ; (el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 120)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className={styles.projects} ref={sectionRef} aria-label="Projects">
      <div className={styles.container}>

        {/* Header */}
        <div className={styles.header}
          data-reveal
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1)' }}
        >
          <div>
            <span className={styles.label}>
              <span className={styles.labelDot}>✦</span>
              Selected work
            </span>
            <h2 className={styles.headline}>
              Projects that<br />
              <em className={styles.headlineItalic}>moved the needle</em>
            </h2>
          </div>
          <Link href="/projects" className={styles.viewAll}>
            View all work
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Project Grid */}
        <div className={styles.grid}>
          {projects.map((project, i) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className={`${styles.card} ${project.featured ? styles.cardFeatured : ''}`}
              data-reveal
              style={{
                opacity: 0,
                transform: 'translateY(40px)',
                transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${(i + 1) * 0.1}s`,
              }}
              id={`project-${project.slug}`}
            >
              {/* Image area */}
              <div className={styles.cardImage} style={{ '--card-color': project.color } as React.CSSProperties}>
                <div className={styles.cardImageInner}>
                  <span className={styles.cardInitials}>{project.title.charAt(0)}</span>
                </div>
                <div className={styles.cardImageOverlay}>
                  <span className={styles.cardViewBtn}>
                    View Case Study
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span className={styles.cardCategory} style={{ color: project.color }}>{project.category}</span>
                  <span className={styles.cardYear}>{project.year}</span>
                </div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.description}</p>
                <div className={styles.cardTags}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.cardTag}>{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
