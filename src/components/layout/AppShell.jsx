import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar.jsx'
import { Topbar } from './Topbar.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'
import '../../styles/workspace.css'

export function AppShell({ page, children }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { isAuthenticated, loading } = useAuth()

  useScrollReveal('.reveal-on-scroll', location.pathname)

  if (loading) {
    return null
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />
  }

  return (
    <div className="app-shell">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="app-main">
        <Topbar page={page} onOpenSidebar={() => setOpen(true)} />
        {children}
      </div>
    </div>
  )
}
