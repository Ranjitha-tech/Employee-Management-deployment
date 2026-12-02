
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Profile() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="profile-page">
      <div className="page-heading">
        <div>
          <h1>Admin Profile</h1>
          <p>View your administrator account information.</p>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {admin?.email?.charAt(0).toUpperCase() || 'A'}
        </div>

        <h2>Administrator</h2>
        <p className="profile-role">System Administrator</p>

        <div className="profile-details">
          <div>
            <span>Account Email</span>
            <strong>{admin?.email || 'Not available'}</strong>
          </div>

          <div>
            <span>Account Role</span>
            <strong>{admin?.role || 'ADMIN'}</strong>
          </div>

          <div>
            <span>Account Status</span>
            <strong>Active</strong>
          </div>
        </div>

        <button
          className="delete-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default Profile
