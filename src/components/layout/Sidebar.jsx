import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { CircleHelp, LogOut, X } from 'lucide-react'
import { Brand } from '../common/Brand.jsx'
import { WORKSPACE_NAV_ITEMS, PATH_TO_ACTIVE_NAV_KEY } from '../../data/constants.js'
import { useAuth } from '../../hooks/useAuth.js'
import { clearAssessment } from '../../services/storage/assessmentStorage.js'

export function Sidebar({ open, onClose }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    onClose()
    clearAssessment()
    await logout()
    navigate('/', { replace: true })
  }

  const activeKey = PATH_TO_ACTIVE_NAV_KEY[location.pathname]

  return (
    <aside className={`app-sidebar ${open ? 'is-open' : ''}`}>
      <div className="sidebar-top">
        <Brand to="/dashboard" />
        <button className="sidebar-close" onClick={onClose} aria-label="Close navigation">
          <X size={19} />
        </button>
      </div>

      <nav className="app-nav" aria-label="Workspace navigation">
        {WORKSPACE_NAV_ITEMS.map(({ name, to, icon: Icon, key }) => (
          <NavLink
            to={to}
            key={key}
            onClick={onClose}
            className={`app-nav-link ${activeKey === key ? 'active' : ''}`}
          >
            <Icon size={17} />
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <Link to="/analysis#methodology" onClick={onClose}>
          <CircleHelp size={16} />
          Methodology
        </Link>
        <button
          className="profile-mini"
          type="button"
          onClick={handleLogout}
          aria-label="Sign out"
          title="Sign out"
          style={{
            border: '1px solid var(--line)',
            borderRadius: '10px',
            background: '#fff',
            cursor: 'pointer',
            width: '100%',
          }}
        >
          <span>{(user?.name || 'U').slice(0, 2).toUpperCase()}</span>
          <div>
            <strong>{user?.name || 'Demo user'}</strong>
            <small>Sign out</small>
          </div>
          <LogOut size={15} />
        </button>
      </div>
    </aside>
  )
}
