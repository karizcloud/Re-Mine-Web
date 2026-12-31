import { useEffect, useRef, useState } from 'react'
import { Cpu, Recycle, ScanLine } from 'lucide-react'
import '../../styles/journey-scrollytelling.css'

const steps = [
  { num: '01', title: 'DEVICE', copy: 'You upload\nyour device', Icon: ScanLine },
  { num: '02', title: 'MATERIALS', copy: 'We identify\nrecoverable materials', Icon: Cpu },
  { num: '03', title: 'VALUE', copy: 'You discover its\ntrue recovery value', Icon: Recycle },
]

export function ScrollytellingJourney() {
  const [activeStep, setActiveStep] = useState(0)
  const journeyRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const timer1 = setTimeout(() => setActiveStep(1), 1200)
            const timer2 = setTimeout(() => setActiveStep(2), 2600)
            return () => {
              clearTimeout(timer1)
              clearTimeout(timer2)
            }
          }
        })
      },
      { threshold: 0.25 }
    )

    const el = journeyRef.current
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="journey-scrollytelling reveal-on-scroll"
      id="how-it-works"
      ref={journeyRef}
      aria-label="How Re-Mine AI works"
    >
      {steps.map(({ num, title, copy, Icon }, idx) => (
        <div
          key={title}
          className={`journey-step-card ${activeStep === idx ? 'is-active' : ''}`}
          onClick={() => setActiveStep(idx)}
          onMouseEnter={() => setActiveStep(idx)}
          role="button"
          tabIndex={0}
          aria-label={`Step ${num} ${title}: ${copy}`}
        >
          <span className="journey-step-num">{num}</span>
          <div className="journey-step-content">
            <Icon size={20} strokeWidth={1.5} className="journey-step-icon" />
            <strong>{title}</strong>
            <p>{copy}</p>
          </div>

          {idx < 2 && (
            <svg className="journey-connector-svg" viewBox="0 0 28 28">
              <circle cx="14" cy="14" r="12" className="journey-connector-circle" />
              <path d="M 11 14 L 17 14 M 14 11 L 17 14 L 14 17" className="journey-connector-arrow" />
            </svg>
          )}
        </div>
      ))}
    </section>
  )
}
