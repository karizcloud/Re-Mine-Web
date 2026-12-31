import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function PrimaryButton({ children, to, className = '', onClick, type = 'submit' }) {
  const content = (
    <>
      {children}
      <ArrowRight size={17} strokeWidth={1.8} />
    </>
  )

  if (to) {
    return (
      <Link to={to} className={`primary-button ${className}`} onClick={onClick}>
        {content}
      </Link>
    )
  }

  return (
    <button className={`primary-button ${className}`} type={type} onClick={onClick}>
      {content}
    </button>
  )
}
