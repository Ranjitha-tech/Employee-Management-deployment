
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem('admin')
    return savedAdmin ? JSON.parse(savedAdmin) : null
  })

  const login = async (email, password) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

   const responseText = await response.text()

let data

try {
  data = JSON.parse(responseText)
} catch {
  data = responseText
}

if (!response.ok) {
  throw new Error(
    typeof data === 'string' ? data : 'Invalid email or password'
  )
}

   const adminData = {
  id: data.id,
  email: data.email,
  role: data.role,
  token: data.token,
}

    localStorage.setItem('admin', JSON.stringify(adminData))
    setAdmin(adminData)

    return adminData
  }

  const logout = () => {
    localStorage.removeItem('admin')
    setAdmin(null)
  }

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
