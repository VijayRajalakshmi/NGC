import { motion } from 'framer-motion'
import Container from '../common/Container.jsx'
import './ProcessSection.css'

const steps = [
  ['01', 'Discover', 'Understand your business, customers and goals.'],
  ['02', 'Strategy', 'Define the right digital solution and priorities.'],
  ['03', 'Design', 'Create the user experience and visual system.'],
  ['04', 'Build', 'Develop the website or digital system.'],
  ['05', 'Launch', 'Set up performance, SEO and conversion foundations.'],
  ['06', 'Grow', 'Improve visibility, leads, automation and ongoing performance.'],
]

function ProcessSection() {
  return <section className="process-section section-pad" aria-labelledby="process-title"><Container><div className="process-heading"><p className="eyebrow">How we work</p><h2 id="process-title">From idea to <span>measurable digital system.</span></h2></div><div className="process-timeline">{steps.map(([number, title, text], index) => <motion.article className="process-step" key={number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: index * 0.07 }}><span className="process-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div></motion.article>)}</div></Container></section>
}

export default ProcessSection
