import { useEffect, useState } from 'react'
import './EngineeringLoader.css'

/**
 * Unique 3D Geometric Hex-Core Engineering Loader
 * - mode="route": Used as React.Suspense fallback during lazy route loads
 * - mode="boot": Used as a fast, non-blocking initial brand reveal overlay
 */
export default function EngineeringLoader({ mode = 'route' }) {
  return (
    <div
      className={`ngc-loader-wrapper ${mode === 'boot' ? 'ngc-loader-boot' : 'ngc-loader-route'}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Next Gen Crafter Technologies"
    >
      {/* Subtle Engineering Grid & Radial Aura */}
      <div className="ngc-loader-grid" aria-hidden="true" />
      <div className="ngc-loader-aura" aria-hidden="true" />

      <div className="ngc-loader-stage">
        {/* 3D Isometric Hexagon & Orbital Core */}
        <div className="ngc-hex-reactor" aria-hidden="true">
          {/* 3D Tilted Gyroscope Orbits */}
          <div className="ngc-gyro-ring ngc-gyro-ring-1">
            <span className="ngc-gyro-node node-blue" />
          </div>
          <div className="ngc-gyro-ring ngc-gyro-ring-2">
            <span className="ngc-gyro-node node-coral" />
          </div>

          {/* Precision Laser-Traced Dual Hexagon SVG */}
          <svg className="ngc-hex-svg" viewBox="0 0 160 160" fill="none">
            <defs>
              <linearGradient id="ngcHexGradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#465CFF" />
                <stop offset="55%" stopColor="#8055E8" />
                <stop offset="100%" stopColor="#FF684A" />
              </linearGradient>
              <linearGradient id="ngcHexGradSecondary" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8055E8" />
                <stop offset="100%" stopColor="#465CFF" />
              </linearGradient>
            </defs>

            {/* Outer Laser Hexagon */}
            <polygon
              className="ngc-hex-outer"
              points="80,10 140,45 140,115 80,150 20,115 20,45"
              stroke="url(#ngcHexGradPrimary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Mid Counter-Rotating Hexagon */}
            <polygon
              className="ngc-hex-mid"
              points="80,28 125,54 125,106 80,132 35,106 35,54"
              stroke="url(#ngcHexGradSecondary)"
              strokeWidth="1.75"
              strokeDasharray="10 6"
            />

            {/* Corner Connection Nodes */}
            <circle className="ngc-vertex-dot v1" cx="80" cy="10" r="3.5" />
            <circle className="ngc-vertex-dot v2" cx="140" cy="45" r="3.5" />
            <circle className="ngc-vertex-dot v3" cx="140" cy="115" r="3.5" />
            <circle className="ngc-vertex-dot v4" cx="80" cy="150" r="3.5" />
            <circle className="ngc-vertex-dot v5" cx="20" cy="115" r="3.5" />
            <circle className="ngc-vertex-dot v6" cx="20" cy="45" r="3.5" />
          </svg>

          {/* Central Pulsing Morph Core */}
          <div className="ngc-core-prism">
            <span className="ngc-core-monogram">NGC</span>
          </div>
        </div>

        {/* Brand Identity & Progress Telemetry */}
        <div className="ngc-loader-meta">
          <div className="ngc-loader-brand">
            <span className="ngc-loader-title">Next Gen Crafter</span>
            <span className="ngc-loader-badge">TECHNOLOGIES</span>
          </div>

          <div className="ngc-loader-bar-track" aria-hidden="true">
            <div className="ngc-loader-bar-fill" />
          </div>

          <div className="ngc-loader-status">
            <span className="ngc-status-dot" aria-hidden="true" />
            <span className="ngc-status-text">CRAFT • CREATE • CONQUER</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Non-blocking initial boot curtain that plays once per session
 * while keeping the underlying DOM mounted for instant SEO indexing.
 */
export function InitialBootLoader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done'
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done'
    }
    return 'active'
  })

  useEffect(() => {
    if (phase === 'done') return
    const exitTimer = setTimeout(() => setPhase('exiting'), 680)
    const doneTimer = setTimeout(() => setPhase('done'), 1050)
    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div className={`ngc-boot-curtain ${phase === 'exiting' ? 'is-exiting' : ''}`} aria-hidden="true">
      <EngineeringLoader mode="boot" />
    </div>
  )
}
