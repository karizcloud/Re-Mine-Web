import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell.jsx'
import { DeviceCard } from '../../components/device/DeviceCard.jsx'
import { AnalysisHeading } from '../../components/analysis/AnalysisHeading.jsx'
import { AnimatedNumber } from '../../components/common/AnimatedNumber.jsx'
import { ValuationBreakdown } from '../../components/valuation/ValuationBreakdown.jsx'
import { useAssessment } from '../../hooks/useAssessment.js'
import '../../styles/workspace.css'

export function ValueEstimationPage() {
  const { assessment } = useAssessment()

  return (
    <AppShell page="valuation">
      <main className="workspace">
        <AnalysisHeading
          eyebrow="VALUATION"
          title="Estimated recovery value"
          copy="A consistent evidence-backed view of the submitted device, materials and practical recovery potential."
        />

        <section className="report-summary">
          <DeviceCard assessment={assessment} />
          <div>
            <p className="eyebrow">POTENTIAL RECOVERABLE VALUE</p>
            <h2>
              <AnimatedNumber value={assessment.valuation.estimatedValue} />
            </h2>
            <p>Estimated value of potentially recoverable materials.</p>
          </div>
        </section>

        <ValuationBreakdown breakdown={assessment.valuation.breakdown} />

        <footer className="research-cta">
          <Link to="/material-evidence" className="outline-button">
            <ArrowLeft size={15} />
            Back
          </Link>
          <Link to="/final-assessment" className="app-primary">
            View Final Assessment <ArrowRight size={15} />
          </Link>
        </footer>
      </main>
    </AppShell>
  )
}
