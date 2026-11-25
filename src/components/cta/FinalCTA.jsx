import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import './FinalCTA.css'

function FinalCTA() {
  return <section className="final-cta section-pad" aria-labelledby="final-cta-title"><Container className="final-cta-inner"><div><p className="eyebrow">Start a useful conversation</p><h2 id="final-cta-title">Your next digital opportunity <span>starts here.</span></h2><p>Tell us what you're trying to build. We'll identify the most practical next step.</p></div><div className="final-cta-actions"><Link className="button final-primary" to="/contact">Get Free Digital Audit <ArrowUpRight size={17} aria-hidden="true" /></Link><WhatsAppButton className="button final-secondary" /></div></Container></section>
}

export default FinalCTA
