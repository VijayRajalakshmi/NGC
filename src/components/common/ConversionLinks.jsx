import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function PrimaryCTA({ to = '/contact', children = 'Get Free Digital Audit', className = '' }) {
  return <Link className={`button conversion-primary ${className}`.trim()} to={to}>{children}<ArrowUpRight size={17} aria-hidden="true" /></Link>
}

export function SecondaryCTA({ to = '/contact', children, className = '' }) {
  return <Link className={`button conversion-secondary ${className}`.trim()} to={to}>{children}<ArrowUpRight size={17} aria-hidden="true" /></Link>
}

export function Breadcrumb({ items = [] }) {
  return <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link>{items.map(({ label, to }, index) => <span key={label}>{index === items.length - 1 ? <strong aria-current="page">{label}</strong> : <Link to={to}>{label}</Link>}</span>)}</nav>
}
