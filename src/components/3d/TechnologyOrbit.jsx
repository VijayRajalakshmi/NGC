import { useState, useEffect } from 'react'
import './TechnologyOrbit.css'

const supportedTechnologies = [
  { name: 'React.js', role: 'Frontend Architecture', category: 'Frontend', badge: 'Core' },
  { name: 'JavaScript (ES6+)', role: 'Core Programming', category: 'Language', badge: 'Core' },
  { name: 'Node.js', role: 'Backend Runtime', category: 'Backend', badge: 'API' },
  { name: 'Express.js', role: 'Microservices & REST', category: 'Backend', badge: 'API' },
  { name: 'PostgreSQL', role: 'Relational Data Store', category: 'Database', badge: 'SQL' },
  { name: 'React Native', role: 'Cross-Platform Mobile', category: 'Mobile', badge: 'App' },
  { name: 'WordPress', role: 'Content Architecture', category: 'CMS', badge: 'Web' },
  { name: 'WooCommerce', role: 'Ecommerce Platform', category: 'Ecommerce', badge: 'Shop' },
]

export default function TechnologyOrbit() {
  const [activeTech, setActiveTech] = useState(supportedTechnologies[0])
  const [angle, setAngle] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Orbital rotation loop (active only on desktop)
  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setAngle((prev) => (prev + 0.008) % (Math.PI * 2))
    }, 30)

    return () => clearInterval(interval)
  }, [isPaused])

  const total = supportedTechnologies.length
  const radiusX = 320 // horizontal orbit semi-axis
  const radiusY = 110 // vertical perspective tilt

  return (
    <div className="tech-orbit-container">
      {/* Desktop Interactive 3D Orbit Display */}
      <div
        className="tech-orbit-stage"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="Interactive 3D Technology Orbital Showcase"
      >
        {/* Orbital Elliptical Rings */}
        <div className="orbit-track-ring ring-outer" aria-hidden="true" />
        <div className="orbit-track-ring ring-inner" aria-hidden="true" />

        {/* Central Core Display */}
        <div className="orbit-center-core">
          <div className="core-beacon-pulse" />
          <div className="core-details">
            <span className="core-category">{activeTech.category}</span>
            <h3 className="core-name">{activeTech.name}</h3>
            <p className="core-role">{activeTech.role}</p>
          </div>
        </div>

        {/* Orbiting Satellites */}
        {supportedTechnologies.map((tech, idx) => {
          const itemAngle = angle + (idx / total) * Math.PI * 2
          const x = Math.cos(itemAngle) * radiusX
          const y = Math.sin(itemAngle) * radiusY
          // Depth calculation: items in front (y > 0) appear larger and in front
          const depth = (Math.sin(itemAngle) + 1) / 2 // 0 (back) to 1 (front)
          const scale = 0.82 + depth * 0.32
          const opacity = 0.6 + depth * 0.4
          const zIndex = Math.round(depth * 100)
          const isSelected = activeTech.name === tech.name

          return (
            <button
              key={tech.name}
              type="button"
              className={`orbit-node-pill ${isSelected ? 'is-selected' : ''}`}
              style={{
                transform: `translate(${x}px, ${y}px) scale(${scale})`,
                opacity,
                zIndex,
              }}
              onMouseEnter={() => setActiveTech(tech)}
              onClick={() => setActiveTech(tech)}
              aria-label={`View ${tech.name} details`}
            >
              <span className="orbit-node-dot" />
              <span className="orbit-node-label">{tech.name}</span>
            </button>
          )
        })}
      </div>

      {/* Mobile Responsive Grid Fallback */}
      <div className="tech-orbit-mobile-grid">
        {supportedTechnologies.map((tech) => (
          <div key={tech.name} className="tech-mobile-card spotlight-card">
            <div className="tech-mobile-header">
              <span className="badge badge-accent">{tech.badge}</span>
              <span className="tech-mobile-category">{tech.category}</span>
            </div>
            <h4>{tech.name}</h4>
            <p>{tech.role}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
