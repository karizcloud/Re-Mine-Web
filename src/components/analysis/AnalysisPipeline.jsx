import { Check } from 'lucide-react'
import { ANALYSIS_PIPELINE_STEPS } from '../../data/constants.js'

export function AnalysisPipeline({ progress, complete }) {
  return (
    <section className="pipeline-section">
      <div className="section-title">
        <div>
          <p className="eyebrow">PROCESSING PIPELINE</p>
          <h2>Analysis progress</h2>
        </div>
      </div>
      <div className="analysis-steps">
        {ANALYSIS_PIPELINE_STEPS.map((title, index) => {
          const done = complete || index < Math.ceil(progress / 20)
          const current = !complete && index === Math.ceil(progress / 20) - 1
          return (
            <div
              className={`analysis-step ${done ? 'done' : current ? 'current' : 'pending'}`}
              key={title}
            >
              <span>{done ? <Check size={15} /> : `0${index + 1}`}</span>
              <div>
                <strong>{title}</strong>
                <p>{done ? 'Complete' : 'Waiting to begin'}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
