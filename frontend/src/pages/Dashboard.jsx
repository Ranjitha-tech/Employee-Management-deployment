
import { useEffect, useState } from 'react'
import { apiFetch } from '../services/api'

const API_URL = '/api/employees'

function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchEmployees = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await apiFetch(
        `${API_URL}/page?pageNumber=0&pageSize=100&sortBy=id`
      )

      if (!response.ok) {
        throw new Error(
          response.status === 403
            ? 'Access denied. Please log in again.'
            : 'Unable to load dashboard data.'
        )
      }

      const data = await response.json()
      setEmployees(data.content || [])
    } catch (err) {
      console.error(err)
      setError(err.message || 'Unable to load dashboard data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  const totalEmployees = employees.length

  const departments = new Set(
    employees
      .map((employee) => employee.department?.trim())
      .filter(Boolean)
  ).size

  const validSalaries = employees
    .map((employee) => Number(employee.salary))
    .filter((salary) => Number.isFinite(salary) && salary >= 0)

  const averageSalary = validSalaries.length
    ? validSalaries.reduce((total, salary) => total + salary, 0) /
      validSalaries.length
    : 0

  const recentEmployees = [...employees]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5)

  return (
    <div className="dashboard-page">
      <div className="page-heading dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your Employee Management Dashboard.</p>
        </div>

        <button
          className="refresh-button"
          onClick={fetchEmployees}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : '↻ Refresh'}
        </button>
      </div>

      {loading ? (
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      ) : error ? (
        <div className="dashboard-error">
          <p>{error}</p>
          <button className="refresh-button" onClick={fetchEmployees}>
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <p>Total Employees</p>
              <h2>{totalEmployees}</h2>
              <span>
                {totalEmployees === 0
                  ? 'Add your first employee to get started'
                  : 'Employees in the system'}
              </span>
            </div>

            <div className="stat-card">
              <p>Departments</p>
              <h2>{departments}</h2>
              <span>Active departments represented</span>
            </div>

            <div className="stat-card">
              <p>Average Salary</p>
              <h2>
                ₹{Math.round(averageSalary).toLocaleString('en-IN')}
              </h2>
              <span>Average employee salary</span>
            </div>
          </div>

          <div className="dashboard-section">
            <h2>Recent Employees</h2>

            {employees.length === 0 ? (
              <p>No employees found.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Designation</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentEmployees.map((employee) => (
                      <tr key={employee.id}>
                        <td>
                          {employee.firstName} {employee.lastName}
                        </td>
                        <td>{employee.email}</td>
                        <td>{employee.department}</td>
                        <td>{employee.designation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Dashboard
