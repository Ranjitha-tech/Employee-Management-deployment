
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export async function apiFetch(endpoint, options = {}) {
  const savedAdmin = localStorage.getItem('admin')
  const admin = savedAdmin ? JSON.parse(savedAdmin) : null

  const headers = {
    ...options.headers,
    ...(admin?.token
      ? { Authorization: `Bearer ${admin.token}` }
      : {}),
  }

  return fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })
}
