import { useState } from 'react'
import { ArrowUpRight, Building2, Dumbbell, Home, BriefcaseBusiness, Hammer, Store } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import './IndustriesSection.css'

const industries = [
  { name: 'Gyms & Fitness', icon: Dumbbell, text: 'Websites and digital systems designed to turn search and social visitors into membership enquiries.' },
  { name: 'Construction', icon: Hammer, text: 'Professional websites and local visibility systems that help construction businesses establish credibility and generate enquiries.' },
  { name: 'Real Estate', icon: Building2, text: 'Digital experiences designed to showcase properties, build trust and capture buyer enquiries.' },
  { name: 'Home Services', icon: Home, text: 'Local search visibility, conversion-focused websites and lead capture for service businesses.' },
  { name: 'Professional Services', icon: BriefcaseBusiness, text: 'Clear digital experiences that help expertise-led businesses explain value and invite the right conversations.' },
  { name: 'Local Businesses', icon: Store, text: 'Practical digital foundations for businesses that want to be easier to find, trust and contact.' },
]

function IndustriesSection() {
  const [activeIndustry, setActiveIndustry] = useState(0)
  const active = industries[activeIndustry]
  const activeLink = activeIndustry === 0 ? '/industries/gyms' : '/industries'
  return (
    <section className="industries-section section-pad" aria-labelledby="industries-title">
      <Container>
        <div className="section-heading"><p className="eyebrow">Who we help</p><h2 id="industries-title">Digital systems built <span>around your industry.</span></h2></div>
        <div className="industry-selector">
          <div className="industry-tabs" role="tablist" aria-label="Industries">
            {industries.map(({ name, icon: Icon }, index) => <button key={name} className={activeIndustry === index ? 'industry-tab is-active' : 'industry-tab'} type="button" role="tab" aria-selected={activeIndustry === index} onClick={() => setActiveIndustry(index)}><Icon size={17} aria-hidden="true" />{name}<ArrowUpRight className="industry-tab-arrow" size={16} aria-hidden="true" /></button>)}
          </div>
          <motion.article className="industry-detail" key={active.name} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}><active.icon size={30} strokeWidth={1.5} aria-hidden="true" /><p className="industry-detail-label">{String(active.name).toUpperCase()}</p><h3>{active.name}</h3><p>{active.text}</p><Link to={activeLink}>Explore the possibilities <ArrowUpRight size={16} aria-hidden="true" /></Link></motion.article>
        </div>
      </Container>
    </section>
  )
}

export default IndustriesSection
