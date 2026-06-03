'use client'

import { useState } from 'react'
import { ProjectData, ProjectScreenshot, ProjectHotspot } from '@/lib/projects'
import styles from './Showcase.module.css'

interface ScreenshotShowcaseProps {
  project: ProjectData
}

export default function ScreenshotShowcase({ project }: ScreenshotShowcaseProps) {
  const screenshots = project.screenshots || []
  const [activeScreenIndex, setActiveScreenIndex] = useState(0)
  const [activeHotspot, setActiveHotspot] = useState<ProjectHotspot | null>(null)

  const currentScreenshot = screenshots[activeScreenIndex]
  const hotspots = currentScreenshot?.hotspots || []

  if (screenshots.length === 0) {
    return (
      <div className={styles.showcaseContainer}>
        <div className={styles.pipelineDetails} style={{ justifyContent: 'center', alignItems: 'center' }}>
          <p className={styles.detailDesc}>No screenshots configured for this project.</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.screenshotShowcaseWrapper}>
      
      {/* 1. Top Section: Browser Window Mockup (Visually static, fully expanded height) */}
      <div className={styles.browserContainer}>
        <div className={styles.browserMock}>
          {/* Top window bar */}
          <div className={styles.browserHeader}>
            <div className={styles.browserDots}>
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
            </div>
            <div className={styles.browserAddress}>
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none" className={styles.lockIcon} aria-hidden="true">
                <rect x="3" y="6" width="10" height="8" rx="1" stroke="currentColor" strokeWidth="2" />
                <path d="M5 6V4a3 3 0 116 0v2" stroke="currentColor" strokeWidth="2" />
              </svg>
              {project.link.replace(/^https?:\/\//, '')}
            </div>
            <div className={styles.browserReload}>
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M13.5 8a5.5 5.5 0 11-1.61-3.89L13.5 5.5m0 0V3m0 2.5H11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* Viewport */}
          <div className={styles.browserViewport}>
            {/* Static image container */}
            <div className={styles.browserImageWrapper}>
              <img
                src={currentScreenshot.url}
                alt={currentScreenshot.title}
                className={styles.browserImage}
              />

              {/* Hotspot overlay pins */}
              {hotspots.map((hotspot) => (
                <button
                  key={hotspot.id}
                  className={`${styles.hotspotPin} ${activeHotspot?.id === hotspot.id ? styles.hotspotPinActive : ''}`}
                  style={{
                    left: `${hotspot.x}%`,
                    top: `${hotspot.y}%`,
                    '--accent-color': project.color,
                  } as React.CSSProperties}
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveHotspot(activeHotspot?.id === hotspot.id ? null : hotspot)
                  }}
                  onMouseEnter={() => setActiveHotspot(hotspot)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  aria-label={`Show annotation for ${hotspot.title}`}
                >
                  <span className={styles.hotspotPulse} />
                  <span className={styles.hotspotDot} />
                  
                  {/* Floating Tooltip */}
                  {activeHotspot?.id === hotspot.id && (
                    <div className={styles.hotspotTooltip}>
                      <div className={styles.tooltipHeader}>
                        {hotspot.badge && <span className={styles.tooltipBadge}>{hotspot.badge}</span>}
                        <span className={styles.tooltipTitle}>{hotspot.title}</span>
                      </div>
                      <p className={styles.tooltipWhy}>{hotspot.why}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Caption underneath browser */}
        <p className={styles.screenshotCaption}>
          <span>✦</span> {currentScreenshot.caption}
        </p>
      </div>

      {/* 2. Bottom Section: Screenshot tabs, descriptions narrative, and hotspots index */}
      <div className={`${styles.descriptionContainerGrid} ${hotspots.length === 0 ? styles.noHotspots : ''}`}>
        
        {/* Left column of bottom section: Developer commentary & tabs */}
        <div className={styles.devCommentary}>
          {/* Tab buttons for screenshot selection */}
          {screenshots.length > 1 && (
            <div className={styles.screenshotPanelTabs}>
              {screenshots.map((screen, idx) => (
                <button
                  key={idx}
                  className={`${styles.screenshotPanelTab} ${activeScreenIndex === idx ? styles.screenshotPanelTabActive : ''}`}
                  onClick={() => {
                    setActiveScreenIndex(idx)
                    setActiveHotspot(null)
                  }}
                  style={{ '--tab-color': project.color } as React.CSSProperties}
                >
                  <span className={styles.tabDot}>✦</span>
                  {screen.title}
                </button>
              ))}
            </div>
          )}

          <div className={styles.commentaryHeader}>
            <h4 className={styles.commentaryTitle}>{currentScreenshot.title}</h4>
            <span className={styles.commentaryLabel}>Developer Narrative</span>
          </div>

          <p className={styles.commentaryText}>
            {currentScreenshot.description || project.description}
          </p>
        </div>

        {/* Right column of bottom section: Technical annotations lists */}
        {hotspots.length > 0 && (
          <div className={styles.hotspotsSidebar}>
            <div className={styles.panelHeader}>
              <span className={styles.panelLabelDot} style={{ backgroundColor: project.color }} />
              <h5 className={styles.panelTitle}>Interactive Annotations</h5>
            </div>

            <div className={styles.annotationList}>
              {hotspots.map((hotspot, idx) => (
                <button
                  key={hotspot.id}
                  className={`${styles.annotationItem} ${activeHotspot?.id === hotspot.id ? styles.annotationItemActive : ''}`}
                  onClick={() => setActiveHotspot(activeHotspot?.id === hotspot.id ? null : hotspot)}
                  onMouseEnter={() => setActiveHotspot(hotspot)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  style={{ '--accent-color': project.color } as React.CSSProperties}
                >
                  <div className={styles.annotationItemHeader}>
                    <span className={styles.annotationNum}>0{idx + 1}</span>
                    <span className={styles.annotationItemTitle}>{hotspot.title}</span>
                    {hotspot.badge && (
                      <span className={styles.annotationBadge} style={{ borderColor: `${project.color}33`, color: project.color }}>
                        {hotspot.badge}
                      </span>
                    )}
                  </div>
                  <div className={styles.annotationItemBody}>
                    <p className={styles.annotationItemWhy}>{hotspot.why}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  )
}
