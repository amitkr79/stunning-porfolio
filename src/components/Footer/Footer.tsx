import Link from 'next/link'
import styles from './Footer.module.css'

const socials = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Twitter / X', href: 'https://twitter.com' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.top}>
          {/* Big CTA line */}
          <div className={styles.cta}>
            <span className={styles.ctaLabel}>Ready to build?</span>
            <Link href="/contact" className={styles.ctaLink} id="footer-contact-link">
              Let&apos;s talk
              <span className={styles.ctaArrow} aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Nav + social */}
          <div className={styles.right}>
            <nav className={styles.nav} aria-label="Footer navigation">
              <Link href="/#about" className={styles.navLink}>About</Link>
              <Link href="/#projects" className={styles.navLink}>Work</Link>
              <Link href="/#services" className={styles.navLink}>Services</Link>
              <Link href="/contact" className={styles.navLink}>Contact</Link>
            </nav>
            <div className={styles.social} aria-label="Social links">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.divider} role="separator" />

        <div className={styles.bottom}>
          <div className={styles.logo}>
            <span className={styles.logoDot} />
            Portfolio
          </div>
          <p className={styles.copy}>
            © {year} · Crafted with precision
          </p>
          <p className={styles.built}>
            Built by Portfolio
          </p>

        </div>
      </div>
    </footer>
  )
}
