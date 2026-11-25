import { motion } from 'framer-motion'
import Container from '../common/Container.jsx'
import './CapabilitiesSection.css'

const capabilities = ['Web Development', 'Web Applications', 'Mobile Applications', 'UI/UX', 'SEO', 'Local SEO', 'CRM', 'Automation', 'Custom Software', 'Analytics']

function CapabilitiesSection() {
  return (
    <section className="capabilities-section section-pad" aria-labelledby="capabilities-title">
      <Container className="capabilities-layout">
        <div className="capabilities-heading"><p className="eyebrow">Beyond the core</p><h2 id="capabilities-title">From first click to <span>full digital system.</span></h2></div>
        <div><p className="capabilities-copy">Our core services are supported by broader technical capabilities, so the right solution can grow with the business around it.</p><div className="capability-list">{capabilities.map((item, index) => <motion.span key={item} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}>{item}</motion.span>)}</div></div>
      </Container>
    </section>
  )
}

export default CapabilitiesSection
