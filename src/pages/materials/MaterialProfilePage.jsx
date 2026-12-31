import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell.jsx'
import { DeviceCard } from '../../components/device/DeviceCard.jsx'
import { AnalysisHeading } from '../../components/analysis/AnalysisHeading.jsx'
import { MaterialList } from '../../components/materials/MaterialList.jsx'
import { MaterialLandscape } from '../../components/materials/MaterialLandscape.jsx'
import { useAssessment } from '../../hooks/useAssessment.js'
import '../../styles/workspace.css'

export function MaterialProfilePage() {
  const { assessment } = useAssessment()

  return (
    <AppShell page="materials">
      <main className="workspace material-profile">
        <AnalysisHeading
          eyebrow="MATERIAL INTELLIGENCE"
          title="Material profile found."
          copy="Re-Mine AI mapped materials most likely present across this device’s major components."
          status="PROFILE READY"
        />

        <section className="profile-identity">
          <DeviceCard assessment={assessment} />
        </section>

        <section className="material-layout">
          <div>
            <div className="section-title">
              <div>
                <p className="eyebrow">MATERIAL OVERVIEW</p>
                <h2>Materials identified</h2>
              </div>
            </div>
            <MaterialList materials={assessment.materials} />
          </div>

          <aside className="composition-card">
            <p className="eyebrow">COMPOSITION PROFILE</p>
            <h2>Material landscape</h2>
            <MaterialLandscape />
            <p>
              Relative representation based on known component construction. No exact quantities are
              claimed.
            </p>
          </aside>
        </section>

        <footer className="research-cta">
          <Link to="/analysis" className="outline-button">
            <ArrowLeft size={15} />
            Back to analysis
          </Link>
          <Link to="/material-research" className="app-primary">
            Explore material research <ArrowRight size={15} />
          </Link>
        </footer>
      </main>
    </AppShell>
  )
}
