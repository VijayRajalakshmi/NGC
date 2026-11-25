import { ArrowRight, Search, MessageCircle, Workflow } from 'lucide-react'
import { motion } from 'framer-motion'
import Container from '../common/Container.jsx'
import './ProblemSection.css'

const problems = [
  { number: '01', title: 'Not Found', text: 'Your customers search Google, but your business may not be visible when they are ready to buy.', icon: Search },
  { number: '02', title: 'Not Converting', text: 'A website can look good and still fail to turn visitors into calls, WhatsApp conversations and enquiries.', icon: MessageCircle },
  { number: '03', title: 'Lost Leads', text: 'Without a simple lead capture and follow-up system, valuable enquiries can disappear.', icon: Workflow },
]

function ProblemSection() {
  return (
    <section className="problem-section section-pad" aria-labelledby="problem-title">
      <Container>
        <div className="section-heading split-heading">
          <div><p className="eyebrow">The digital gap</p><h2 id="problem-title">Being online <span>isn't enough.</span></h2></div>
          <p>Your customers are already searching, comparing and deciding online. If your digital presence is difficult to find, difficult to trust or difficult to contact, opportunities are lost.</p>
        </div>
        <div className="problem-grid">
          {problems.map(({ number, title, text, icon: Icon }, index) => (
            <motion.article className="problem-card" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.1 }}>
              <div className="problem-top"><span>{number}</span><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></div>
              <h3>{title}</h3><p>{text}</p><ArrowRight className="card-arrow" size={18} aria-hidden="true" />
            </motion.article>
          ))}
        </div>
        <p className="problem-close">We build the system connecting all three.</p>
      </Container>
    </section>
  )
}

export default ProblemSection
