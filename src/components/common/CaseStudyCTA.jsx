import SecondaryCTA from './SecondaryCTA.jsx'

function CaseStudyCTA({ to = '/contact', children = 'Discuss a similar project' }) {
  return <SecondaryCTA to={to}>{children}</SecondaryCTA>
}

export default CaseStudyCTA
