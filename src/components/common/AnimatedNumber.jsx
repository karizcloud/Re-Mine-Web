import { useNumberCounter } from '../../hooks/useNumberCounter.js'

export function AnimatedNumber({ value, duration = 600 }) {
  const animatedValue = useNumberCounter(value, duration)
  return <span>{animatedValue}</span>
}
