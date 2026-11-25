import { MessageSquareQuote } from 'lucide-react'
import Container from '../common/Container.jsx'
import './TestimonialsSection.css'

function TestimonialsSection() {
  return <section className="testimonials-section section-pad" aria-labelledby="testimonials-title"><Container><div className="feedback-panel"><MessageSquareQuote size={25} strokeWidth={1.5} aria-hidden="true" /><p className="eyebrow">Client feedback</p><h2 id="testimonials-title">Good work should be <span>heard from the people it helps.</span></h2><p>Verified client feedback will be added here as it becomes available.</p></div></Container></section>
}

export default TestimonialsSection
