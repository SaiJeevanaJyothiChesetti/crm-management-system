import { BarChart3, KanbanSquare, LogOut, Target, Workflow } from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Dashboard', icon: BarChart3 },
  { to: '/leads', label: 'Leads', icon: Target },
  { to: '/pipeline', label: 'Pipeline', icon: KanbanSquare },
  { to: '/tasks', label: 'Tasks', icon: Workflow },
]

export default function AppLayout() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span>MC</span>
          <div>
            <strong>Manufacturing CRM</strong>
            <small>BDA workspace</small>
          </div>
        </div>
        <nav>
          {links.map((link) => {
            const Icon = link.icon
            return (
              <NavLink key={link.to} to={link.to}>
                <Icon size={18} />
                {link.label}
              </NavLink>
            )
          })}
        </nav>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <small>Welcome back</small>
            <h1>{user?.name || 'Team member'}</h1>
          </div>
          <button className="ghost-button" type="button" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </header>
        <Outlet />
      </main>
    </div>
  )
}
