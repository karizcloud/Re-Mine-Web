import { Link } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar.jsx'
import { CornerBotanicalFraming } from '../../components/landing/BotanicalDecoration.jsx'
import { IDENTIFICATION_METHODS } from '../../data/constants.js'
import '../../styles/method-selection.css'

export function MethodSelectionPage() {
  return (
    <div className="method-page page-enter">
      <CornerBotanicalFraming />
      <Navbar />
      <main className="method-main">
        <h1>
          How would you like to identify
          <br />
          your device?
        </h1>
        <section className="method-options" aria-label="Device identification method">
          {IDENTIFICATION_METHODS.map(({ label, title, copy, to, icon: Icon }) => (
            <Link className="method-card" to={to} key={to} aria-label={`${title}: ${label.toLowerCase()}`}>
              <span className="method-icon">
                <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <p className="method-label">{label}</p>
              <h2>{title}</h2>
              <p className="method-copy">{copy}</p>
              <span className="method-button">Select</span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  )
}
