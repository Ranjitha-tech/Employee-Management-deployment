
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AdminLayout() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <h2 className="sidebar-logo">
          Employee<span>Hub</span>
        </h2>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/employees">Employees</NavLink>
          <NavLink to="/departments">Departments</NavLink>
          <NavLink to="/profile">Admin Profile</NavLink>
        </nav>

        <div className="sidebar-bottom">
          <p>{admin?.email || 'Admin'}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h3>Admin Portal</h3>
            <p>Employee Management System</p>
          </div>
          <span className="admin-badge">ADMIN</span>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default AdminLayout
