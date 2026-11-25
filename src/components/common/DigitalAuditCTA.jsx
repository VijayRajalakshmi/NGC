import PrimaryCTA from './PrimaryCTA.jsx'

function DigitalAuditCTA({ children = 'Get Free Digital Audit', className = '' }) {
  return <PrimaryCTA className={className}>{children}</PrimaryCTA>
}

export default DigitalAuditCTA
