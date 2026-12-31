import { Link } from 'react-router-dom'
import { Recycle } from 'lucide-react'

export function Brand({ to = '/' }) {
  return (
    <Link className="brand" to={to} aria-label="Re-Mine AI home">
      <span className="brand-mark">
        <Recycle size={15} />
      </span>
      Re-Mine <i>AI</i>
    </Link>
  )
}
