import { Code2, Cloud, LineChart, Search, Workflow, Zap } from 'lucide-react'
import Container from '../common/Container.jsx'
import './TechnologySection.css'

const technology = [['React', Code2], ['Vite', Zap], ['JavaScript', Code2], ['Node.js', Cloud], ['SEO', Search], ['Automation', Workflow], ['Analytics', LineChart], ['Cloud', Cloud]]

function TechnologySection() {
  return <section className="technology-section section-pad" aria-labelledby="technology-title"><Container className="technology-layout"><div><p className="eyebrow">The toolkit</p><h2 id="technology-title">Built on <span>modern technology.</span></h2></div><div className="technology-badges">{technology.map(([name, Icon]) => <span key={name}><Icon size={16} strokeWidth={1.7} aria-hidden="true" />{name}</span>)}</div></Container></section>
}

export default TechnologySection
