import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumb({ items = [] }) {
  if (!items.length) return null

  return (
    <nav aria-label="Breadcrumb" className="breadcrumb-nav" style={{ marginBottom: '1.5rem' }}>
      <ol
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.45rem',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          fontSize: '0.85rem',
          color: 'var(--color-text-muted)',
        }}
      >
        <li style={{ display: 'inline-flex', alignItems: 'center' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'inherit',
              transition: 'color var(--transition-fast)',
            }}
          >
            <Home size={14} aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li
              key={item.label || index}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <ChevronRight size={13} aria-hidden="true" style={{ opacity: 0.6 }} />
              {isLast || !item.to ? (
                <span
                  style={{
                    color: 'var(--color-accent)',
                    fontWeight: 600,
                  }}
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  style={{
                    color: 'inherit',
                    transition: 'color var(--transition-fast)',
                  }}
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
