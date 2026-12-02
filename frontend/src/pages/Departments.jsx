
import { useEffect, useState } from 'react'
import { apiFetch } from '../services/api'

const API_URL = '/api/employees'

function Departments() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch(`${API_URL}/page?pageNumber=0&pageSize=100&sortBy=id`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load departments')
        }
        return response.json()
      })
      .then((data) => setEmployees(data.content || []))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false))
  }, [])

 const departmentCounts = employees.reduce((counts, employee) => {
  const department = employee.department?.trim() || 'Unassigned'
  counts[department] = (counts[department] || 0) + 1
  return counts
}, {})

const sortedDepartments = Object.entries(departmentCounts).sort(
  ([a], [b]) => a.localeCompare(b)
)
  return (
    <div className="departments-page">
      <div className="page-heading">
        <div>
          <h1>Departments</h1>
          <p>View departments and their employee distribution.</p>
        </div>
      </div>

      {loading ? (
        <p>Loading departments...</p>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <p>Total Departments</p>
              <h2>{Object.keys(departmentCounts).length}</h2>
            </div>

            <div className="stat-card">
              <p>Total Employees</p>
              <h2>{employees.length}</h2>
            </div>
          </div>

          <div className="dashboard-section">
            <h2>Department Overview</h2>

            {Object.keys(departmentCounts).length === 0 ? (
              <p>No department records found.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Department</th>
                      <th>Number of Employees</th>
                    </tr>
                  </thead>

                  <tbody>
                   {sortedDepartments.map(([department, count]) => (
                        <tr key={department}>
                          <td>{department}</td>
                          <td>{count}</td>
                        </tr>
                      )
                    )}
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

export default Departments
