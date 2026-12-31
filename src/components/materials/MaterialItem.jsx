import { ChevronRight } from 'lucide-react'

export function MaterialItem({ name, relevance, found, color }) {
  return (
    <div className="material-item">
      <i className={`material-dot ${color}`} />
      <div>
        <strong>{name}</strong>
        <small>{relevance}</small>
      </div>
      <p>
        Likely present in
        <br />
        {found}
      </p>
      <ChevronRight size={17} />
    </div>
  )
}
