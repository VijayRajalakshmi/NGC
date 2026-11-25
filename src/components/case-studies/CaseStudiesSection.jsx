import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import projects from '../../data/projects.js'
import './CaseStudiesSection.css'

function CaseStudiesSection() {
  return (
    <section className="case-studies-section section-pad" aria-labelledby="case-studies-title">
      <Container>
        <div className="section-heading case-heading"><p className="eyebrow">Selected work</p><h2 id="case-studies-title">Built for <span>real businesses.</span></h2><p>Every project starts with the business context, the audience and the next useful action.</p></div>
        <div className="case-study-list">
          {projects.map((project, index) => (
            <motion.article className={`case-study-card case-study-${['blue', 'violet', 'cyan'][index]}`} key={project.slug} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.1 }}>
              <div className="case-visual"><div className="case-visual-grid" /><span>{index === 0 ? 'Featured project' : 'Project view'}</span><ExternalLink size={20} aria-hidden="true" /></div>
              <div className="case-content"><p className="case-industry">{project.industry}</p><h3>{project.name}</h3><p>{project.description}</p><span className="case-services">Project Purpose: {project.purpose}</span><Link to={project.path}>View Case Study <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default CaseStudiesSection
