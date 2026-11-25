import { useEffect, useRef, useState } from 'react'

/**
 * Reusable Scroll Reveal Component
 * Uses IntersectionObserver to trigger smooth, GPU-accelerated CSS reveals
 * and automatic staggered child card animations.
 * Respects prefers-reduced-motion automatically.
 */
export default function RevealOnScroll({
  children,
  animation = 'fade-up', // 'fade-up' | 'fade-in' | 'slide-in-left' | 'slide-in-right' | 'scale-reveal' | 'blur-up'
  delay = 0, // delay in milliseconds
  threshold = 0.1,
  stagger = false, // when true, staggers direct children of the container (or first child grid)
  className = '',
  as: Component = 'div',
  ...props
}) {
  const domRef = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  })

  useEffect(() => {
    if (isVisible) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (domRef.current) observer.unobserve(domRef.current)
          }
        })
      },
      { threshold, rootMargin: '0px 0px -45px 0px' }
    )

    const currentElem = domRef.current
    if (currentElem) observer.observe(currentElem)

    return () => {
      if (currentElem) observer.unobserve(currentElem)
    }
  }, [threshold, isVisible])

  const style = delay > 0 ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <Component
      ref={domRef}
      className={`reveal-elem reveal-${animation} ${stagger ? 'reveal-stagger-group' : ''} ${
        isVisible ? 'is-revealed' : ''
      } ${className}`}
      style={style}
      {...props}
    >
      {children}
    </Component>
  )
}
