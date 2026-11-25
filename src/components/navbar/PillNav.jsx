import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ChevronDown } from 'lucide-react'
import './PillNav.css'

/**
 * PillNav — React Bits PillNav-JS-CSS adapted for Next Gen Crafter Technologies
 * Features GSAP radial hover-circle expansion, dual sliding labels, active indicator,
 * and integrated dropdown support for Services & Industries mega menus.
 */
export default function PillNav({
  items = [],
  activeHref = '/',
  ease = 'power3.easeOut',
  baseColor = '#F2F0FF',
  pillColor = '#FFFFFF',
  hoveredPillTextColor = '#FFFFFF',
  pillTextColor = '#20243A',
  hoverCircleColor = '#465CFF',
}) {
  const circleRefs = useRef([])
  const tlRefs = useRef([])
  const activeTweenRefs = useRef([])
  const navItemsRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const layout = () => {
      circleRefs.current.forEach((circle, index) => {
        if (!circle?.parentElement) return

        const pill = circle.parentElement
        const rect = pill.getBoundingClientRect()
        const { width: w, height: h } = rect
        if (w === 0 || h === 0) return

        const R = ((w * w) / 4 + h * h) / (2 * h)
        const D = Math.ceil(2 * R) + 2
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1
        const originY = D - delta

        circle.style.width = `${D}px`
        circle.style.height = `${D}px`
        circle.style.bottom = `-${delta}px`

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
        })

        const label = pill.querySelector('.pill-label')
        const hoverLabel = pill.querySelector('.pill-label-hover')

        if (label) gsap.set(label, { y: 0 })
        if (hoverLabel) gsap.set(hoverLabel, { y: h + 12, opacity: 0 })

        tlRefs.current[index]?.kill()

        if (prefersReducedMotion) return

        const tl = gsap.timeline({ paused: true })
        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 0.45, ease, overwrite: 'auto' }, 0)

        if (label) {
          tl.to(label, { y: -(h + 8), duration: 0.45, ease, overwrite: 'auto' }, 0)
        }
        if (hoverLabel) {
          gsap.set(hoverLabel, { y: Math.ceil(h + 16), opacity: 0 })
          tl.to(hoverLabel, { y: 0, opacity: 1, duration: 0.45, ease, overwrite: 'auto' }, 0)
        }

        tlRefs.current[index] = tl
      })
    }

    layout()

    const onResize = () => layout()
    window.addEventListener('resize', onResize)

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {})
    }

    const activeTweens = activeTweenRefs.current
    const timelines = tlRefs.current

    return () => {
      window.removeEventListener('resize', onResize)
      activeTweens.forEach((tw) => tw?.kill())
      timelines.forEach((tl) => tl?.kill())
    }
  }, [items, ease])

  const handleEnter = (i) => {
    const tl = tlRefs.current[i]
    if (!tl) return
    activeTweenRefs.current[i]?.kill()
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease,
      overwrite: 'auto',
    })
  }

  const handleLeave = (i) => {
    const tl = tlRefs.current[i]
    if (!tl) return
    activeTweenRefs.current[i]?.kill()
    activeTweenRefs.current[i] = tl.tweenTo(0, {
      duration: 0.22,
      ease,
      overwrite: 'auto',
    })
  }

  const cssVars = {
    '--pill-base': baseColor,
    '--pill-bg': pillColor,
    '--pill-hover-text': hoveredPillTextColor,
    '--pill-text': pillTextColor,
    '--pill-circle': hoverCircleColor,
  }

  const isItemActive = (item) => {
    if (item.href === '/') return activeHref === '/'
    if (item.matchPrefix) return activeHref.startsWith(item.matchPrefix)
    return activeHref === item.href || activeHref.startsWith(`${item.href}/`)
  }

  return (
    <nav className="pill-nav-items" ref={navItemsRef} style={cssVars} aria-label="Main Navigation">
      <ul className="pill-list" role="menubar">
        {items.map((item, i) => {
          const active = isItemActive(item)
          return (
            <li key={item.label} className="pill-list-item nav-link-item" role="none">
              {item.dropdown ? (
                <>
                  <button
                    type="button"
                    role="menuitem"
                    aria-haspopup="true"
                    className={`pill ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                  >
                    <span
                      className="hover-circle"
                      aria-hidden="true"
                      ref={(el) => {
                        circleRefs.current[i] = el
                      }}
                    />
                    <span className="label-stack">
                      <span className="pill-label">
                        {item.label}
                        <ChevronDown size={13} className="pill-chevron" aria-hidden="true" />
                      </span>
                      <span className="pill-label-hover" aria-hidden="true">
                        {item.label}
                        <ChevronDown size={13} className="pill-chevron" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                  {item.dropdown}
                </>
              ) : (
                <Link
                  role="menuitem"
                  to={item.href}
                  className={`pill ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onMouseEnter={() => handleEnter(i)}
                  onMouseLeave={() => handleLeave(i)}
                >
                  <span
                    className="hover-circle"
                    aria-hidden="true"
                    ref={(el) => {
                      circleRefs.current[i] = el
                    }}
                  />
                  <span className="label-stack">
                    <span className="pill-label">{item.label}</span>
                    <span className="pill-label-hover" aria-hidden="true">
                      {item.label}
                    </span>
                  </span>
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
