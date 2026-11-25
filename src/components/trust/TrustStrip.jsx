import { MapPin, Layers3, Sparkles, UsersRound } from 'lucide-react'
import { motion } from 'framer-motion'
import Container from '../common/Container.jsx'
import './TrustStrip.css'

const trustItems = [
  { icon: Layers3, label: 'Projects Delivered', value: 'Growing portfolio' },
  { icon: UsersRound, label: 'Clients', value: 'Businesses we support' },
  { icon: MapPin, label: 'Chennai Based', value: 'Tamil Nadu, India' },
  { icon: Sparkles, label: 'Core Solutions', value: 'Web, search & systems' },
]

function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Company overview">
      <Container className="trust-grid">
        {trustItems.map(({ icon: Icon, label, value }, index) => (
          <motion.div className="trust-item" key={label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: index * 0.08 }}>
            <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
            <div><strong>{label}</strong><span>{value}</span></div>
          </motion.div>
        ))}
      </Container>
    </section>
  )
}

export default TrustStrip
