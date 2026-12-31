import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell.jsx'
import { DeviceCard } from '../../components/device/DeviceCard.jsx'
import { AnalysisHeading } from '../../components/analysis/AnalysisHeading.jsx'
import { useAssessment } from '../../hooks/useAssessment.js'
import '../../styles/workspace.css'

export function RecoveryProfilePage() {
  const { assessment } = useAssessment()

  return (
    <AppShell page="recovery">
      <main className="workspace">
        <AnalysisHeading
          eyebrow="RECOVERY PROFILE"
          title="Material recovery potential."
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

        <footer className="research-cta">
          <Link to="/material-research" className="outline-button">
            <ArrowLeft size={15} />
            Back
          </Link>
          <Link to="/material-evidence" className="app-primary">
            View material evidence <ArrowRight size={15} />
          </Link>
        </footer>
      </main>
    </AppShell>
  )
}
