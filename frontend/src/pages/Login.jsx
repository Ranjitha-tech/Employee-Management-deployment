
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

 
const handleLogin = async (e) => {
  e.preventDefault()
  setError('')

  if (!email.trim() || !password.trim()) {
    setError('Please enter your email and password.')
    return
  }

  try {
    await login(email, password)
    navigate('/dashboard')
  } catch (error) {
    setError(error.message || 'Login failed. Please try again.')
  }
}


  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Employee<span>Hub</span></h1>
        <p className="login-subtitle">Admin & HR Portal</p>

        <h2>Welcome Back</h2>
        <p className="login-description">
          Sign in to manage your organization.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        <p className="login-footer">
          Employee Management System
        </p>
      </div>
    </div>
  )
}

export default Login
