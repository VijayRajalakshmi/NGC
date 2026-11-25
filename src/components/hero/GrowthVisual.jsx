import { ArrowUpRight, Check, Search, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import './GrowthVisual.css'

function GrowthVisual() {
  return (
    <div className="growth-visual" aria-label="Illustrative digital growth dashboard">
      <div className="visual-orbit visual-orbit-one" />
      <div className="visual-orbit visual-orbit-two" />
      <motion.div className="visual-float visual-float-top" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
        <Sparkles size={15} aria-hidden="true" />
        <span>Digital growth system</span>
      </motion.div>
      <div className="dashboard-window">
        <div className="dashboard-header">
          <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
          <span>growth / overview</span>
          <span className="dashboard-status"><span /> Live view</span>
        </div>
        <div className="dashboard-body">
          <div className="dashboard-intro">
            <div>
              <p className="dashboard-kicker">Illustrative dashboard</p>
              <h2>Make every digital touchpoint count.</h2>
            </div>
            <div className="dashboard-icon"><ArrowUpRight size={18} aria-hidden="true" /></div>
          </div>
          <div className="metric-grid">
            <div className="metric-card metric-card-blue"><span>Website performance</span><strong>92%</strong><div className="mini-bars"><i /><i /><i /><i /><i /></div></div>
            <div className="metric-card metric-card-violet"><span>Google visibility</span><strong>Growing</strong><div className="trend-line"><i /><i /><i /><i /><i /><i /></div></div>
          </div>
          <div className="enquiries-card">
            <div className="enquiries-heading"><span>Enquiries</span><span className="positive"><ArrowUpRight size={13} aria-hidden="true" /> +24</span></div>
            <div className="enquiries-graph" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="graph-labels"><span>Mon</span><span>Today</span></div>
          </div>
          <div className="dashboard-footer"><span><Check size={13} aria-hidden="true" /> Practical systems</span><span><Search size={13} aria-hidden="true" /> Clear direction</span></div>
        </div>
      </div>
      <motion.div className="visual-float visual-float-bottom" animate={{ y: [0, 7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}>
        <span className="float-pulse" /> <span>Built around outcomes</span>
      </motion.div>
    </div>
  )
}

export default GrowthVisual
