import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell.jsx'
import { DeviceCard } from '../../components/device/DeviceCard.jsx'
import { AnalysisHeading } from '../../components/analysis/AnalysisHeading.jsx'
import { AnimatedNumber } from '../../components/common/AnimatedNumber.jsx'
import { useAssessment } from '../../hooks/useAssessment.js'
import '../../styles/workspace.css'

export function FinalAssessmentPage() {
  const { assessment } = useAssessment()

  return (
    <AppShell page="assessments">
      <main className="workspace">
        <AnalysisHeading
          eyebrow="FINAL ASSESSMENT"
          title="Your device assessment"
          copy="A consistent evidence-backed view of the submitted device, materials and practical recovery potential."
          status="ASSESSMENT COMPLETE"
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

        <section className="finding-strip">
          {[
            ['Device', assessment.device.name],
            ['Materials', `${assessment.materials.length} categories`],
            ['Evidence', assessment.evidence.confidence],
            ['Estimated value', assessment.valuation.estimatedValue],
          ].map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>
                {label === 'Estimated value' ? <AnimatedNumber value={value} /> : value}
              </strong>
            </div>
          ))}
        </section>

        <footer className="research-cta">
          <Link to="/value-estimation" className="outline-button">
            <ArrowLeft size={15} />
            Back
          </Link>
          <Link to="/dashboard" className="app-primary">
            Return to Dashboard <ArrowRight size={15} />
          </Link>
          <Link to="/method-selection" className="outline-button">
            <Plus size={15} />
            Start New Analysis
          </Link>
        </footer>
      </main>
    </AppShell>
  )
}
