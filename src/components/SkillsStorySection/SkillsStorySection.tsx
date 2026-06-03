'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from './SkillsStorySection.module.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface SkillItem {
  name: string
  icon: string
  isCustomSvg?: boolean
}

interface SkillCategory {
  num: string
  title: string
  description: string
  skills: SkillItem[]
}

const skillCategories: SkillCategory[] = [
  {
    num: '01',
    title: 'Languages',
    description: 'Clean, algorithmic logic across runtimes.',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Java', icon: 'java' },
      { name: 'SQL', icon: 'postgresql' }
    ]
  },
  {
    num: '02',
    title: 'Frontend Systems',
    description: 'Responsive, modular mobile & web UIs.',
    skills: [
      { name: 'React.js', icon: 'react' },
      { name: 'React Native', icon: 'react' }
    ]
  },
  {
    num: '03',
    title: 'Backend Core',
    description: 'High-concurrency async REST/GraphQL APIs.',
    skills: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Django', icon: 'django' },
      { name: 'Django REST', icon: 'django' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' }
    ]
  },
  {
    num: '04',
    title: 'AI & Data Engineering',
    description: 'LLM RAG networks, scraper grids, and ETL pipelines.',
    skills: [
      { name: 'LLM Integration', icon: 'gemini', isCustomSvg: true },
      { name: 'Prompt Eng.', icon: 'sparkles', isCustomSvg: true },
      { name: 'ETL Pipelines', icon: 'database', isCustomSvg: true },
      { name: 'Web Scraping', icon: 'python' },
      { name: 'Machine Learning', icon: 'brain', isCustomSvg: true }
    ]
  },
  {
    num: '05',
    title: 'Databases & Storage',
    description: 'ACID transactional tables and key-value layers.',
    skills: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' }
    ]
  },
  {
    num: '06',
    title: 'Cloud & DevOps',
    description: 'Containerized relays and deployment pipelines.',
    skills: [
      { name: 'AWS Systems', icon: 'amazonwebservices' },
      { name: 'Docker', icon: 'docker' },
      { name: 'CI/CD Pipelines', icon: 'github' }
    ]
  }
]

export default function SkillsStorySection() {
  const sectionRef = useRef<HTMLElement>(null)

  // Mouse move tracker on bento cards for custom spotlight glows
  useEffect(() => {
    const cards = document.querySelectorAll(`.${styles.bentoCard}`)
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
  }, [])

  // GSAP ScrollTrigger staggered cards slide-up entrance
  useGSAP(
    () => {
      gsap.fromTo(
        `.${styles.bentoCard}`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: `.${styles.bentoGrid}`,
            start: 'top 85%',
          }
        }
      )
    },
    { scope: sectionRef }
  )

  // Custom SVG render helper
  const renderCustomSvg = (icon: string) => {
    switch (icon) {
      case 'gemini':
        return (
          <svg viewBox="0 0 24 24" fill="#c8ff00" style={{ width: '100%', height: '100%' }}>
            <path d="M12 2c0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10-5.523 0-10-4.477-10-10 5.523 0 10-4.477 10-10z" />
          </svg>
        )
      case 'sparkles':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="2" style={{ width: '100%', height: '100%' }}>
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3m-12.8-6.2l2.1 2.1m7.4 7.4l2.1 2.1m-11.6 4.2l2.1-2.1m7.4-7.4l2.1-2.1" />
            <circle cx="12" cy="12" r="2.5" fill="#c8ff00" />
          </svg>
        )
      case 'database':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="2" style={{ width: '100%', height: '100%' }}>
            <path d="M4 6c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3zm0 6c0 1.66 3.58 3 8 3s8-1.34 8-3" />
            <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6M4 6v12M20 6v12" />
          </svg>
        )
      case 'brain':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="2" style={{ width: '100%', height: '100%' }}>
            <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-2.5 2.5M14.5 2a2.5 2.5 0 0 0-2.5 2.5v15a2.5 2.5 0 0 0 2.5 2.5" />
            <path d="M12 7h5.5M12 11H6.5" strokeLinecap="round" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section id="skills" ref={sectionRef} className={styles.skillsSection} aria-label="Skills Bento Grid">
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.label}>
            <span className={styles.labelDot}>✦</span>
            Engineering Ecosystem
          </span>
          <h2 className={styles.headline}>
            Creative Stack &amp;<br />
            <em className={styles.headlineItalic}>Systems Engineering</em>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className={styles.bentoGrid}>
          {skillCategories.map((category) => (
            <div key={category.title} className={styles.bentoCard} data-cursor-hover>
              {/* Mouse Spotlight Glow */}
              <div className={styles.cardGlow} />

              <div className={styles.cardHeader}>
                <div className={styles.titleRow}>
                  <span className={styles.cardNum}>{category.num}</span>
                  <h3 className={styles.cardTitle}>{category.title}</h3>
                </div>
                <p className={styles.cardDesc}>{category.description}</p>
              </div>

              {/* Chips wrap */}
              <div className={styles.chipsWrap}>
                {category.skills.map((skill) => (
                  <div key={skill.name} className={styles.skillChip}>
                    <div className={styles.chipIcon}>
                      {skill.isCustomSvg ? (
                        renderCustomSvg(skill.icon)
                      ) : (
                        <img
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}/${skill.icon}-original.svg`}
                          alt={`${skill.name} icon`}
                          loading="lazy"
                          onError={(e) => {
                            const img = e.currentTarget
                            img.onerror = null
                            if (skill.icon === 'django') {
                              img.src = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg'
                            } else if (skill.icon === 'express') {
                              img.src = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg'
                            } else if (skill.icon === 'github') {
                              img.src = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg'
                            } else if (skill.icon === 'amazonwebservices') {
                              img.src = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg'
                            }
                          }}
                        />
                      )}
                    </div>
                    <span className={styles.chipName}>{skill.name}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
