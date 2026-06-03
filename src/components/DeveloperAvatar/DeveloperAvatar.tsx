'use client'

import { useEffect, useState } from 'react'

export default function DeveloperAvatar() {
  const [svgContent, setSvgContent] = useState('')

  useEffect(() => {
    // Dynamic cache-busting fetch to ensure we load the latest fixed SVG
    fetch('/avatar.svg?v=2.0')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load avatar')
        return res.text()
      })
      .then((data) => {
        // Strip out the <?xml ...?> prologue so it renders inline in HTML5 cleanly
        let cleanSvg = data.replace(/<\?xml.*?\?>/i, '')
        // Inject inline styles on the root <svg> element to override fixed 900x900 dims and scale dynamically
        cleanSvg = cleanSvg.replace(/<svg\s+/i, '<svg style="width: 100%; height: 100%; display: block; object-fit: contain;" ')
        setSvgContent(cleanSvg)
      })
      .catch((err) => {
        console.error('Error inlining animated SVG:', err)
      })
  }, [])

  if (!svgContent) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Premium Neon Spinner */}
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid rgba(200, 255, 0, 0.1)', borderTopColor: '#c8ff00', animation: 'spin 1s linear infinite' }} />
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div 
      style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      dangerouslySetInnerHTML={{ __html: svgContent }} 
    />
  )
}
