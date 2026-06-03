'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import AuraLogo from '@/components/AuraLogo/AuraLogo'
import { usePathname } from 'next/navigation'
import styles from './Navbar.module.css'

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#projects', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const logoLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const logo = logoLinkRef.current
    if (!logo) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = logo.getBoundingClientRect()
      // Center coordinates of logo element
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      // Vector distance from center to mouse
      const x = e.clientX - centerX
      const y = e.clientY - centerY

      // Pull logo slightly toward cursor (max pull 15px)
      const pullX = Math.max(-15, Math.min(15, x * 0.3))
      const pullY = Math.max(-15, Math.min(15, y * 0.3))

      logo.style.transform = `translate(${pullX}px, ${pullY}px)`
      logo.style.transition = 'transform 0.1s ease-out'
    }

    const handleMouseLeave = () => {
      logo.style.transform = 'translate(0px, 0px)'
      logo.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
    }

    logo.addEventListener('mousemove', handleMouseMove)
    logo.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      logo.removeEventListener('mousemove', handleMouseMove)
      logo.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="banner">
        <Link href="/" className={styles.logo} aria-label="Home" ref={logoLinkRef}>
          <AuraLogo size={42} animated={true} />
        </Link>

        <nav className={styles.links} aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.link}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.right}>
          <Link href="/contact" className={styles.cta}>
            Let&apos;s Talk
          </Link>
          <button
            id="nav-menu-toggle"
            className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile overlay menu */}
      <div
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className={styles.mobileLinks} aria-label="Mobile navigation">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              style={{ transitionDelay: menuOpen ? `${i * 0.08}s` : '0s' }}
            >
              <span className={styles.mobileLinkNumber}>0{i + 1}</span>
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`${styles.mobileLink} ${styles.mobileCta}`}
            style={{ transitionDelay: menuOpen ? `${navLinks.length * 0.08}s` : '0s' }}
          >
            <span className={styles.mobileLinkNumber}>05</span>
            Let&apos;s Talk
          </Link>
        </nav>

        <div className={styles.mobileFooter}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.mobileSocial}>GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.mobileSocial}>LinkedIn</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.mobileSocial}>Twitter</a>
        </div>
      </div>
    </>
  )
}
