import { ArrowUpRight, Globe2, SearchCheck, Workflow } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import './ServicesSection.css'

const services = [
  { number: '01', label: 'Websites', title: 'Digital Experiences That Convert', description: 'Responsive, high-performance websites designed around your customers, your offer and the actions you want visitors to take.', icon: Globe2, to: '/services/web-development' },
  { number: '02', label: 'Google Growth', title: 'Get Found Where Customers Search', description: 'SEO, Local SEO and Google Business Profile optimization designed to improve your search visibility and local discovery.', icon: SearchCheck, to: '/services/seo' },
  { number: '03', label: 'Digital Systems', title: 'Capture. Organize. Follow Up.', description: 'Lead forms, WhatsApp, CRM and automation systems that help businesses capture and manage enquiries more effectively.', icon: Workflow, to: '/services/automation' },
]

function ServicesSection() {
  return (
    <section className="services-section section-pad" aria-labelledby="services-title">
      <Container>
        <div className="section-heading"><p className="eyebrow">What we do</p><h2 id="services-title">Three digital systems.<br /><span>One business goal.</span></h2><p>We focus on the parts of your digital presence that directly influence visibility, trust and enquiries.</p></div>
        <div className="services-grid">
          {services.map(({ number, label, title, description, icon: Icon, to }, index) => (
            <motion.article className="service-card" key={label} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.1 }}>
              <div className="service-card-top"><span>{number}</span><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></div><p className="service-label">{label}</p><h3>{title}</h3><p>{description}</p><Link to={to} aria-label={`Explore ${label}`}><ArrowUpRight size={19} aria-hidden="true" /></Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ServicesSection
