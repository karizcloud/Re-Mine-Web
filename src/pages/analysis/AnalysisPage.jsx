import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell.jsx'
import { DeviceCard } from '../../components/device/DeviceCard.jsx'
import { AnalysisHeading } from '../../components/analysis/AnalysisHeading.jsx'
import { AnalysisPipeline } from '../../components/analysis/AnalysisPipeline.jsx'
import { useAnalysis } from '../../hooks/useAnalysis.js'
import '../../styles/workspace.css'

export function AnalysisPage() {
  const { assessment, isComplete, progress } = useAnalysis()

  return (
    <AppShell page="analysis">
      <main className="workspace analysis-page">
        <AnalysisHeading
          eyebrow="DEVICE ANALYSIS"
          title={isComplete ? 'Analysis complete.' : 'Analyzing your device.'}
          copy="Re-Mine AI is identifying components, materials and recovery potential from your submission."
          status={isComplete ? 'ANALYSIS COMPLETE' : 'ANALYSIS IN PROGRESS'}
        />

        <section className="analysis-overview">
          <DeviceCard assessment={assessment} />
          <div className="overview-progress">
            <div
              className="analysis-ring"
              style={{
                background: `conic-gradient(var(--forest) ${progress * 3.6}deg, #dce6df 0)`,
              }}
            >
              <div>
                <strong>
                  {progress}
                  <small>%</small>
                </strong>
                <span>complete</span>
              </div>
            </div>
            <div>
              <strong>{isComplete ? 'Material profile ready' : 'Processing assessment'}</strong>
              <p>
                {isComplete
                  ? 'The next stage is ready to review.'
                  : 'Mapping components and recoverable materials.'}
              </p>
            </div>
          </div>
        </section>

        <AnalysisPipeline progress={progress} complete={isComplete} />

        <footer className="analysis-footer">
          <Link to="/review" className="outline-button">
            <ArrowLeft size={15} />
            Back to review
          </Link>
          {isComplete ? (
            <Link
              to="/material-profile"
              className="app-primary"
              title="Continue to Material Profile"
              aria-label="Continue to Material Profile"
            >
              <span style={{ color: '#fff' }}>Continue to Material Profile</span>
              <ArrowRight size={15} />
            </Link>
          ) : (
            <span>Analysis progresses automatically.</span>
          )}
        </footer>
      </main>
    </AppShell>
  )
}
