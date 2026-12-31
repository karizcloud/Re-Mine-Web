import { Menu } from 'lucide-react'
import { PAGE_CONTEXT_TITLES } from '../../data/constants.js'
import { useAuth } from '../../hooks/useAuth.js'

export function Topbar({ page, onOpenSidebar }) {
  const { user } = useAuth()
  const title = PAGE_CONTEXT_TITLES[page] || 'Workspace overview'

  return (
    <header className="app-topbar">
      <button className="workspace-menu" onClick={onOpenSidebar} aria-label="Open navigation">
        <Menu size={20} />
      </button>
      <span>{title}</span>
      <div className="topbar-actions">
        <b>{(user?.name || 'U').slice(0, 2).toUpperCase()}</b>
      </div>
    </header>
  )
}
