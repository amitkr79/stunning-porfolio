'use client'

import styles from './AuraLogo.module.css'

interface AuraLogoProps {
  size?: number
  animated?: boolean
}

export default function AuraLogo({ size = 48, animated = true }: AuraLogoProps) {
  // Compute fluid scaling sizing for modern typography
  const baseFontSize = size * 0.46

  return (
    <div
      className={`${styles.logoContainer} ${animated ? styles.animated : ''}`}
      style={{
        '--logo-base-size': `${size}px`,
        '--logo-font-size': `${baseFontSize}px`,
      } as React.CSSProperties}
      role="img"
      aria-label="Portfolios Brand Logo"
    >
      <div className={styles.logoTextWrap}>
        <span className={styles.logoBrand}>Port</span>
        <span className={styles.logoAccent}>folio</span>
      </div>
    </div>
  )
}

