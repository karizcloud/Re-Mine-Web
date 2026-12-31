import { useEffect } from 'react'

export function useScrollReveal(selector = '.reveal-on-scroll', dependency = null) {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )

    const elements = document.querySelectorAll(selector)
    elements.forEach((el) => observer.observe(el))

    return () => {
      elements.forEach((el) => observer.unobserve(el))
    }
  }, [selector, dependency])
}

export function useHeroParallax(targetSelector = '.hero-device-image') {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const isMobile = window.innerWidth <= 800
    if (isMobile) return

    let requestID = null
    const element = document.querySelector(targetSelector)
    if (!element) return

    const handleScroll = () => {
      const scrolled = window.scrollY
      if (scrolled < 900) {
        requestID = requestAnimationFrame(() => {
          const offset = Math.min(scrolled * 0.05, 24)
          element.style.transform = `translateY(${-offset}px)`
        })
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (requestID) cancelAnimationFrame(requestID)
    }
  }, [targetSelector])
}
