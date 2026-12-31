import { AnimatedNumber } from '../common/AnimatedNumber.jsx'

export function ValuationBreakdown({ breakdown = [] }) {
  return (
    <section className="valuation-layout">
      <div>
        <div className="section-title">
          <div>
            <p className="eyebrow">VALUE BREAKDOWN</p>
            <h2>Material contribution</h2>
          </div>
        </div>
        <div className="value-table">
          {breakdown.map(([name, qty, ref, value]) => (
            <div key={name}>
              <span>
                <b>Material</b>
                {name}
              </span>
              <span>
                <b>Recoverable quantity</b>
                {qty}
              </span>
              <span>
                <b>Reference value</b>
                {ref}
              </span>
              <strong>
                <AnimatedNumber value={value} />
              </strong>
            </div>
          ))}
        </div>
      </div>
      <aside className="contribution-panel">
        <p className="eyebrow">ESTIMATE LIMITATIONS</p>
        <p>
          Market prices fluctuate, quantities and recovery efficiency are estimates, and processing
          costs matter. This is an intelligence estimate, not a guaranteed payout.
        </p>
      </aside>
    </section>
  )
}
