import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Brand } from '../common/Brand.jsx'
import { PrimaryButton } from '../common/PrimaryButton.jsx'
import { MagneticButton } from '../common/MagneticButton.jsx'
import { useAuth } from '../../hooks/useAuth.js'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated, logout } = useAuth()
  const closeMenu = () => setOpen(false)

  const handleLogout = async () => {
    await logout()
    closeMenu()
    navigate('/', { replace: true })
  }

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Brand />
        <div className="nav-links">
          <a href="/#how-it-works">How It Works</a>
          <a href="/#materials">Materials</a>
          <a href="/#about">About</a>
          {isAuthenticated && <Link to="/dashboard">Dashboard</Link>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <MagneticButton>
            <PrimaryButton to={isAuthenticated ? '/method-selection' : '/signin'} className="nav-cta">
              Analyze My Device
            </PrimaryButton>
          </MagneticButton>
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="nav-logout-btn"
              type="button"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '41px',
                padding: '0 18px',
                fontSize: '13px',
                cursor: 'pointer',
                background: 'transparent',
                border: '1px solid var(--border)',
                borderRadius: '999px',
                color: 'var(--ink)',
                fontWeight: '500',
                transition: 'all 0.2s',
              }}
              aria-label="Sign out"
            >
              Sign Out
            </button>
          )}
        </div>
        <button
          className="menu-button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>
      <div className={`mobile-nav ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <a href="/#how-it-works" onClick={closeMenu}>
          How It Works
        </a>
        <a href="/#materials" onClick={closeMenu}>
          Materials
        </a>
        <a href="/#about" onClick={closeMenu}>
          About
        </a>
        {isAuthenticated && (
          <Link to="/dashboard" onClick={closeMenu}>
            Dashboard
          </Link>
        )}
        <Link
          to={isAuthenticated ? '/method-selection' : '/signin'}
          className="primary-button mobile-nav-cta"
          onClick={closeMenu}
        >
          Analyze My Device
          <ArrowRight size={17} strokeWidth={1.8} />
        </Link>
        {isAuthenticated && (
          <button
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              textAlign: 'left',
              padding: '12px 0',
              fontSize: '15px',
              color: 'var(--ink)',
              cursor: 'pointer',
              fontWeight: '500',
            }}
          >
            Sign Out
          </button>
        )}
      </div>
    </header>
  )
}
