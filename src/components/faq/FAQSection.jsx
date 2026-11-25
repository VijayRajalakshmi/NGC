import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Container from '../common/Container.jsx'
import './FAQSection.css'

const questions = [
  ['What type of websites do you build?', 'We build responsive, conversion-focused websites for businesses that need a clearer digital presence and a practical path to enquiries.'],
  ['Do you provide SEO and Local SEO?', 'Yes. SEO and Local SEO are part of our core services, including foundations for local discovery and search visibility.'],
  ['Can you optimize Google Business Profile?', 'We can help improve the clarity and consistency of your Google Business Profile as part of a broader local visibility plan.'],
  ['Can you connect WhatsApp and lead capture?', 'Yes. We can connect forms, WhatsApp and practical follow-up workflows based on how your business handles enquiries.'],
  ['How long does a website project take?', 'Timing depends on the scope, content and feedback cycle. We define the phases and priorities clearly during the strategy stage.'],
  ['Do you provide ongoing support?', 'Ongoing support can be discussed around updates, improvements, search visibility and digital system needs.'],
  ['Do you work with businesses outside Chennai?', 'Yes. Next Gen Crafter Technologies is based in Chennai and can work with businesses in other locations through remote collaboration.'],
]

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)
  return <section className="faq-section section-pad" aria-labelledby="faq-title"><Container className="faq-layout"><div className="faq-heading"><p className="eyebrow">Common questions</p><h2 id="faq-title">A clearer start to <span>the conversation.</span></h2></div><div className="faq-list">{questions.map(([question, answer], index) => <div className="faq-item" key={question}><h3><button type="button" aria-expanded={openIndex === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex(openIndex === index ? null : index)}>{question}<ChevronDown size={18} aria-hidden="true" /></button></h3><div id={`faq-answer-${index}`} className={openIndex === index ? 'faq-answer is-open' : 'faq-answer'} hidden={openIndex !== index}><p>{answer}</p></div></div>)}</div></Container></section>
}

export default FAQSection
