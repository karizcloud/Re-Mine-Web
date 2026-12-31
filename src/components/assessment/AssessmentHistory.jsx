import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Search } from 'lucide-react'

export function AssessmentHistory({ recent = [] }) {
  return (
    <section className="recent-section">
      <div className="section-title">
        <div>
          <p className="eyebrow">ASSESSMENT HISTORY</p>
          <h2>Recent analyses</h2>
        </div>
        <Link to="/final-assessment">
          View all <ArrowRight size={15} />
        </Link>
      </div>
      <div className="recent-list">
        {recent.map(([name, detail, value, to]) => (
          <Link to={to} className="recent-row" key={name}>
            <span className="device-symbol">
              <Search size={18} />
            </span>
            <div>
              <strong>{name}</strong>
              <small>{detail}</small>
            </div>
            <span className={to === '/analysis' ? 'progress-tag' : 'complete-tag'}>
              {to === '/analysis' ? 'In progress' : 'Completed'}
            </span>
            <b>{value}</b>
            <ChevronRight size={18} />
          </Link>
        ))}
      </div>
    </section>
  )
}
