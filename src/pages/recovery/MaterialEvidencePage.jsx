import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell.jsx'
import { DeviceCard } from '../../components/device/DeviceCard.jsx'
import { AnalysisHeading } from '../../components/analysis/AnalysisHeading.jsx'
import { EvidenceLedger } from '../../components/recovery/EvidenceLedger.jsx'
import { useAssessment } from '../../hooks/useAssessment.js'
import '../../styles/workspace.css'

export function MaterialEvidencePage() {
  const { assessment } = useAssessment()

  return (
    <AppShell page="evidence">
      <main className="workspace">
        <AnalysisHeading
          eyebrow="MATERIAL EVIDENCE"
          title="Evidence behind the recovery profile."
          copy="A consistent evidence-backed view of the submitted device, materials and practical recovery potential."
        />

        <section className="report-summary">
          <DeviceCard assessment={assessment} />
          <div>
            <p className="eyebrow">OVERALL RECOVERY</p>
            <h2>{assessment.recovery.potential}</h2>
            <p>
              Recovery depends on accessibility, processing method and component condition.
            </p>
          </div>
        </section>

        <EvidenceLedger assessment={assessment} />

        <footer className="research-cta">
          <Link to="/recovery-profile" className="outline-button">
            <ArrowLeft size={15} />
            Back
          </Link>
          <Link to="/value-estimation" className="app-primary">
            Estimate value <ArrowRight size={15} />
          </Link>
        </footer>
      </main>
    </AppShell>
  )
}
