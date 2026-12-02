
export async function apiFetch(endpoint, options = {}) {
  const savedAdmin = localStorage.getItem('admin')
  const admin = savedAdmin ? JSON.parse(savedAdmin) : null

  const headers = {
    ...options.headers,
    ...(admin?.token
      ? { Authorization: `Bearer ${admin.token}` }
      : {}),
  }

  return fetch(endpoint, {
    ...options,
    headers,
  })
}
