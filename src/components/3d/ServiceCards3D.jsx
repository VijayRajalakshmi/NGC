import { Link } from 'react-router-dom'
import { ArrowRight, Code, Server, TrendingUp, CheckCircle2 } from 'lucide-react'
import './ServiceCards3D.css'

export default function ServiceCards3D() {
  return (
    <div className="service-divisions-3d-grid">
      {/* Division 1: Web Development */}
      <div className="division-3d-card division-web spotlight-card">
        <div className="division-3d-visual">
          <div className="floating-browser-panel">
            <div className="browser-panel-bar">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
              <span className="browser-url-pill">nextgencrafter.in/react19</span>
            </div>
            <div className="browser-panel-canvas">
              <div className="floating-layer-back" />
              <div className="floating-layer-mid">
                <span className="layer-tag">React 19 + Vite</span>
                <span className="layer-bar-1" />
                <span className="layer-bar-2" />
              </div>
              <div className="floating-layer-front">
                <Code size={18} color="#FF6B35" />
                <span>Sub-Second Architecture</span>
              </div>
            </div>
          </div>
        </div>

        <div className="division-3d-content">
          <span className="badge badge-accent">Division 1 • Core Technology</span>
          <h3>Web Development</h3>
          <p>
            High-performance corporate websites, customer portals, and ecommerce systems engineered with modern React, Vite, and clean modular CSS.
          </p>
          <ul className="division-3d-feature-list">
            <li><CheckCircle2 size={16} /> <span>Business & Corporate Websites</span></li>
            <li><CheckCircle2 size={16} /> <span>Ecommerce & Fast UPI Integrations</span></li>
            <li><CheckCircle2 size={16} /> <span>Custom Web Apps & Portals</span></li>
          </ul>
          <Link to="/services/web-development" className="division-3d-cta">
            <span>Explore Web Development</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Division 2: Software Development */}
      <div className="division-3d-card division-software spotlight-card">
        <div className="division-3d-visual">
          <div className="system-architecture-node-graph">
            <div className="system-node central-hub">
              <Server size={22} color="#FFFFFF" />
              <span>Core Engine</span>
            </div>
            <div className="system-satellite sat-1">
              <span>PostgreSQL</span>
            </div>
            <div className="system-satellite sat-2">
              <span>CRM API</span>
            </div>
            <div className="system-satellite sat-3">
              <span>Automation</span>
            </div>
            <div className="pulse-track track-1" />
            <div className="pulse-track track-2" />
          </div>
        </div>

        <div className="division-3d-content">
          <span className="badge badge-accent">Division 2 • Enterprise Systems</span>
          <h3>Software Development</h3>
          <p>
            Bespoke internal software platforms, sales CRM pipelines, and workflow automation that eliminate operational bottlenecks.
          </p>
          <ul className="division-3d-feature-list">
            <li><CheckCircle2 size={16} /> <span>Custom CRM & Lead Management</span></li>
            <li><CheckCircle2 size={16} /> <span>Business Process Automation</span></li>
            <li><CheckCircle2 size={16} /> <span>RESTful APIs & ERP Integrations</span></li>
          </ul>
          <Link to="/services/custom-software-development" className="division-3d-cta">
            <span>Explore Custom Software</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Division 3: Digital Growth */}
      <div className="division-3d-card division-growth spotlight-card">
        <div className="division-3d-visual">
          <div className="growth-analytics-visual">
            <div className="analytics-chart-stage">
              <div className="chart-bar bar-1"><span className="bar-val">+48%</span></div>
              <div className="chart-bar bar-2"><span className="bar-val">+85%</span></div>
              <div className="chart-bar bar-3"><span className="bar-val">+140%</span></div>
              <div className="chart-trend-line" />
            </div>
            <div className="floating-metric-pill">
              <TrendingUp size={16} color="#10B981" />
              <span>Local Map Pack Rank #1</span>
            </div>
          </div>
        </div>

        <div className="division-3d-content">
          <span className="badge badge-accent">Division 3 • Acquisition Engine</span>
          <h3>Digital Growth & SEO</h3>
          <p>
            Code-level technical SEO, Google Business Profile optimization, and conversion engineering that turn search traffic into revenue.
          </p>
          <ul className="division-3d-feature-list">
            <li><CheckCircle2 size={16} /> <span>Technical & On-Page SEO</span></li>
            <li><CheckCircle2 size={16} /> <span>Coimbatore & Tamil Nadu Local SEO</span></li>
            <li><CheckCircle2 size={16} /> <span>Conversion Rate Optimization</span></li>
          </ul>
          <Link to="/services/digital-growth" className="division-3d-cta">
            <span>Explore Growth Services</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
