import { useEffect, useState } from 'react'

export function useNumberCounter(targetValue, duration = 600) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (typeof targetValue === 'number') {
      runAnimation(targetValue, duration, setDisplayValue)
      return
    }

    if (typeof targetValue === 'string') {
      const match = targetValue.match(/\d[\d,]*/)
      if (!match) {
        setDisplayValue(targetValue)
        return
      }
      const numeric = parseInt(match[0].replace(/,/g, ''), 10)
      if (isNaN(numeric)) {
        setDisplayValue(targetValue)
        return
      }

      runAnimation(numeric, duration, (val) => {
        const formatted = val.toLocaleString('en-IN')
        setDisplayValue(targetValue.replace(/\d[\d,]*/, formatted))
      })
    }
  }, [targetValue, duration])

  return displayValue || targetValue
}

function runAnimation(target, duration, onUpdate) {
  let startTime = null
  let animationFrame = null

  const step = (timestamp) => {
    if (!startTime) startTime = timestamp
    const progress = Math.min((timestamp - startTime) / duration, 1)
    const easedProgress = 1 - Math.pow(1 - progress, 3)
    const current = Math.floor(easedProgress * target)

    onUpdate(current)

    if (progress < 1) {
      animationFrame = requestAnimationFrame(step)
    } else {
      onUpdate(target)
    }
  }

  animationFrame = requestAnimationFrame(step)
  return () => cancelAnimationFrame(animationFrame)
}
