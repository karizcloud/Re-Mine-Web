import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell.jsx'
import { AnalysisHeading } from '../../components/analysis/AnalysisHeading.jsx'
import { useAssessment } from '../../hooks/useAssessment.js'
import { MOCK_EVIDENCE_SOURCES } from '../../data/mock/materials.js'
import '../../styles/workspace.css'

export function MaterialResearchPage() {
  const { assessment } = useAssessment()
  const [selected, setSelected] = useState(assessment.materials[0])

  return (
    <AppShell page="research">
      <main className="workspace research-page">
        <AnalysisHeading
          eyebrow="MATERIAL RESEARCH"
          title="Understanding the material composition."
          copy="Explore component relationships and the evidence behind the identified materials."
        />

        <div className="material-selector">
          {assessment.materials.map((m) => (
            <button
              className={selected[0] === m[0] ? 'active' : ''}
              onClick={() => setSelected(m)}
              key={m[0]}
            >
              <i className={m[3]} />
              {m[0]}
            </button>
          ))}
        </div>

        <section className="research-grid">
          <div>
            <section className="selected-material">
              <p className="eyebrow">SELECTED MATERIAL</p>
              <h2>{selected[0]}</h2>
              <h3>Potential locations</h3>
              <div className="location-pills">
                {selected[2].split(' · ').map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </section>

            <section className="why-section">
              <p className="eyebrow">MATERIAL INTELLIGENCE</p>
              <h2>Why it is present</h2>
              <p>
                {selected[0]} is commonly used in electronic devices and may occur across component
                assemblies, conductive paths, wiring and connectors.
              </p>
            </section>
          </div>

          <aside className="evidence-panel">
            <p className="eyebrow">COMPONENT EVIDENCE</p>
            <h2>Evidence relationship</h2>
            <p>
              Evidence is supported by device identification and known component construction; it is
              not laboratory confirmation.
            </p>
          </aside>
        </section>

        <section className="sources-section">
          <div>
            <p className="eyebrow">TRACEABILITY</p>
            <h2>Evidence sources</h2>
          </div>
          <div className="source-list">
            {MOCK_EVIDENCE_SOURCES.map(({ title, type }) => (
              <div key={title}>
                <div>
                  <strong>{title}</strong>
                  <small>{type}</small>
                </div>
                <span>Reference available</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="research-cta">
          <Link to="/material-profile" className="outline-button">
            <ArrowLeft size={15} />
            Back to Material Profile
          </Link>
          <Link to="/recovery-profile" className="app-primary">
            View recovery profile <ArrowRight size={15} />
          </Link>
        </footer>
      </main>
    </AppShell>
  )
}
