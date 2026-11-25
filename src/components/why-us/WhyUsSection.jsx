import { ArrowUpRight, Compass, Gauge, Layers3, Sprout } from 'lucide-react'
import { motion } from 'framer-motion'
import Container from '../common/Container.jsx'
import './WhyUsSection.css'

const principles = [
  { title: 'Business First', text: 'Start with the business problem, not the technology.', icon: Compass },
  { title: 'Conversion Focused', text: 'Design around enquiries, calls and useful customer actions.', icon: Gauge },
  { title: 'Technical Quality', text: 'Modern, maintainable and performance-conscious development.', icon: Layers3 },
  { title: 'Built to Grow', text: 'Connect website, search visibility, automation and ongoing optimization.', icon: Sprout },
]

function WhyUsSection() {
  return <section className="why-us-section section-pad" aria-labelledby="why-us-title"><Container><div className="why-heading"><p className="eyebrow">Why Next Gen Crafter</p><h2 id="why-us-title">Technology is only useful when it <span>moves the business forward.</span></h2></div><div className="principles-grid">{principles.map(({ title, text, icon: Icon }, index) => <motion.article className="principle-card" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.08 }}><div><Icon size={21} strokeWidth={1.6} aria-hidden="true" /><ArrowUpRight className="principle-arrow" size={17} aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p></motion.article>)}</div></Container></section>
}

export default WhyUsSection
