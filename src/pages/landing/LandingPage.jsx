import { Link } from 'react-router-dom'
import { ArrowRight, BarChart3, Cpu, Upload } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar.jsx'
import { Footer } from '../../components/layout/Footer.jsx'
import { HeroVisualization } from '../../components/landing/HeroVisualization.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import '../../styles/landing.css'

export function LandingPage() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="landing-page page-enter">
      <Navbar />
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">E-WASTE INTELLIGENCE</p>
            <h1>
              Discover the
              <br />
              value inside
              <br />
              your e-waste.
            </h1>
            <p className="hero-description">
              Upload a device and let our AI identify recoverable materials and estimate its true
              recovery value.
            </p>
            <Link
              to={isAuthenticated ? '/method-selection' : '/signin'}
              className="primary-button"
            >
              Analyze My Device
            </Link>
          </div>
          <HeroVisualization />
        </section>

        <section className="journey" id="how-it-works">
          <div className="journey-step">
            <span className="step-number">01</span>
            <div className="step-main">
              <Upload size={19} />
              <strong>STEP ONE</strong>
              <p>Upload your{'\n'}device image</p>
            </div>
            <ArrowRight className="journey-arrow" size={16} />
          </div>
          <div className="journey-step">
            <span className="step-number">02</span>
            <div className="step-main">
              <Cpu size={19} />
              <strong>STEP TWO</strong>
              <p>AI identifies{'\n'}components</p>
            </div>
            <ArrowRight className="journey-arrow" size={16} />
          </div>
          <div className="journey-step">
            <span className="step-number">03</span>
            <div className="step-main">
              <BarChart3 size={19} />
              <strong>STEP THREE</strong>
              <p>See recoverable{'\n'}materials & value</p>
            </div>
          </div>
        </section>

        <section className="continuation" id="materials">
          <p className="eyebrow">WHAT REMAINS</p>
          <h2>
            From old device to
            <br />
            recoverable value.
          </h2>
          <p>
            Re-Mine AI helps you understand what your discarded electronics may still contain — and
            what those materials could be worth when responsibly recovered.
          </p>
        </section>
        <section id="about" className="about-anchor" aria-label="About Re-Mine AI" />
      </main>
      <Footer />
    </div>
  )
}
