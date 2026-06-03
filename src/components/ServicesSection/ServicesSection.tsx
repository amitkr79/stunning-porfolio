'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import styles from './ServicesSection.module.css'

const services = [
  {
    id: 1,
    number: '01',
    title: 'Full-Stack Development',
    description: 'End-to-end web applications built with Next.js, React, FastAPI and PostgreSQL. From MVP to production-ready at scale.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'TypeScript'],
  },
  {
    id: 2,
    number: '02',
    title: 'UI/UX Design',
    description: 'Pixel-perfect interfaces crafted in Figma with deep attention to motion, accessibility, and conversion optimization.',
    tags: ['Figma', 'Framer', 'Motion Design', 'Prototyping'],
  },
  {
    id: 3,
    number: '03',
    title: 'API Architecture',
    description: 'Scalable REST and GraphQL APIs with FastAPI. Auth systems, third-party integrations, and real-time WebSocket features.',
    tags: ['FastAPI', 'GraphQL', 'REST', 'WebSockets'],
  },
  {
    id: 4,
    number: '04',
    title: 'Performance & SEO',
    description: 'Lighthouse 100 scores, Core Web Vitals optimization, technical SEO audits, and CDN/edge deployment strategies.',
    tags: ['Core Web Vitals', 'SEO', 'CDN', 'Edge'],
  },
]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-reveal]').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 100)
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
    <section id="services" className={styles.services} ref={sectionRef} aria-label="Services">
      <div className={styles.container}>

        {/* Header */}
        <div
          className={styles.header}
          data-reveal
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1)' }}
        >
          <span className={styles.label}>
            <span className={styles.labelDot}>✦</span>
            What I offer
          </span>
          <div className={styles.headerRow}>
            <h2 className={styles.headline}>
              Services built for<br />
              <em className={styles.headlineItalic}>global impact</em>
            </h2>
            <p className={styles.headerSub}>
              Whether you need a full product or a single feature —
              I deliver with precision, speed, and a designer&apos;s eye.
            </p>
          </div>
        </div>

        {/* Services list */}
        <div className={styles.list}>
          {services.map((service, i) => (
            <div
              key={service.id}
              className={styles.item}
              data-reveal
              style={{
                opacity: 0,
                transform: 'translateY(24px)',
                transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${(i + 1) * 0.09}s`,
              }}
            >
              <span className={styles.itemNumber}>{service.number}</span>
              <div className={styles.itemContent}>
                <h3 className={styles.itemTitle}>{service.title}</h3>
                <p className={styles.itemDesc}>{service.description}</p>
                <div className={styles.itemTags}>
                  {service.tags.map((tag) => (
                    <span key={tag} className={styles.itemTag}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className={styles.itemArrow} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3.5 14.5L14.5 3.5M14.5 3.5H6M14.5 3.5V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div
          className={styles.cta}
          data-reveal
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1) 0.5s' }}
        >
          <div className={styles.ctaContent}>
            <h3 className={styles.ctaHeadline}>
              Have a project in mind?
            </h3>
            <p className={styles.ctaSub}>
              Let&apos;s talk about your idea. I typically respond within 24 hours.
            </p>
          </div>
          <Link href="/contact" className={styles.ctaBtn} id="services-contact-cta">
            Start a conversation
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
