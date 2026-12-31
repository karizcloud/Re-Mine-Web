import { Link } from 'react-router-dom'
import { ArrowRight, Plus, Search } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell.jsx'
import { AssessmentHistory } from '../../components/assessment/AssessmentHistory.jsx'
import { useAssessment } from '../../hooks/useAssessment.js'
import { MOCK_RECENT_ASSESSMENTS } from '../../data/mock/devices.js'
import '../../styles/workspace.css'

export function DashboardPage() {
  const { assessment, startNewAnalysis } = useAssessment()
  const complete = assessment.analysis.status === 'complete'

  const recent = [
    [
      assessment.device.name,
      complete ? 'Assessment complete' : `Analysis at ${assessment.analysis.progress}%`,
      complete ? assessment.valuation.estimatedValue : '—',
      complete ? '/final-assessment' : '/analysis',
    ],
    ...MOCK_RECENT_ASSESSMENTS.map((item) => [item.name, item.detail, item.value, item.to]),
  ]

  return (
    <AppShell page="dashboard">
      <main className="workspace">
        <section className="workspace-heading">
          <div>
            <p className="eyebrow">RE-MINE AI / PERSONAL WORKSPACE</p>
            <h1>Workspace overview.</h1>
            <p>Turn discarded electronics into measurable material intelligence.</p>
          </div>
          <Link to="/method-selection" onClick={startNewAnalysis} className="app-primary">
            <Plus size={17} />
            Analyze new device
          </Link>
        </section>

        <section className="active-analysis">
          <div className="active-copy">
            <div className="section-kicker">
              <i />
              {complete ? 'LATEST ASSESSMENT' : 'ACTIVE ANALYSIS'}
            </div>
            <div className="device-line">
              <span className="mini-device">
                <Search size={19} />
              </span>
              <div>
                <h2>{assessment.device.name}</h2>
                <p>
                  {assessment.device.category} · {assessment.device.year}
                </p>
              </div>
            </div>
            <div className="active-progress">
              <div>
                <span>{complete ? 'Assessment complete' : 'Analysis in progress'}</span>
                <strong>{complete ? '100%' : `${assessment.analysis.progress}%`}</strong>
              </div>
              <div className="progress-track">
                <i style={{ width: `${complete ? 100 : assessment.analysis.progress}%` }} />
              </div>
              <p>
                {complete
                  ? 'Material intelligence, recovery and valuation are ready.'
                  : 'Continue processing your submitted device.'}
              </p>
            </div>
          </div>
          <Link to={complete ? '/final-assessment' : '/analysis'} className="analysis-ring">
            <div>
              <strong>
                {complete ? 100 : assessment.analysis.progress}
                <small>%</small>
              </strong>
              <span>{complete ? 'ready' : 'complete'}</span>
            </div>
          </Link>
        </section>

        <section className="dashboard-grid">
          <AssessmentHistory recent={recent} />

          <section className="material-section">
            <p className="eyebrow">MATERIAL INTELLIGENCE</p>
            <h2>Recovery profile</h2>
            <p>Materials identified across this assessment.</p>
            <div className="material-bar">
              {assessment.materials.map((m, i) => (
                <i className={m[3]} style={{ width: `${[32, 26, 16, 12, 14][i]}%` }} key={m[0]} />
              ))}
            </div>
            <div className="material-key">
              {assessment.materials.map(([name, , , color]) => (
                <span key={name}>
                  <i className={color} />
                  {name}
                </span>
              ))}
            </div>
            <Link to="/material-profile">
              Explore material intelligence <ArrowRight size={15} />
            </Link>
          </section>
        </section>
      </main>
    </AppShell>
  )
}
