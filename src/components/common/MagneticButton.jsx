import { useEffect, useRef } from 'react'

export function MagneticButton({ children }) {
  const btnRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouch) return

    const btn = btnRef.current
    if (!btn) return

    let requestID = null

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY)

      if (dist < 60) {
        const pullX = (e.clientX - centerX) * 0.2
        const pullY = (e.clientY - centerY) * 0.2

        requestID = requestAnimationFrame(() => {
          btn.style.transform = `translate3d(${pullX}px, ${pullY}px, 0)`
        })
      } else {
        btn.style.transform = 'translate3d(0, 0, 0)'
      }
    }

    const handleMouseLeave = () => {
      btn.style.transform = 'translate3d(0, 0, 0)'
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    btn.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (btn) btn.removeEventListener('mouseleave', handleMouseLeave)
      if (requestID) cancelAnimationFrame(requestID)
    }
  }, [])

  return (
    <span
      ref={btnRef}
      className="magnetic-button-wrap"
      style={{
        display: 'inline-block',
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
    </span>
  )
}
