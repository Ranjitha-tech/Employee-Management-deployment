
import { useEffect, useState } from 'react'
import { apiFetch } from '../services/api'

const API_URL = '/api/employees'

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  department: '',
  designation: '',
  salary: ''
}

function Employees() {
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchEmployees = async () => {
    try {
      const response = await apiFetch(
        `${API_URL}/page?pageNumber=0&pageSize=100&sortBy=id`
      )

      if (!response.ok) {
        throw new Error('Failed to load employees')
      }

      const data = await response.json()
      setEmployees(data.content || [])
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const openAddForm = () => {
    setEditingId(null)
    setForm(emptyForm)
    setShowForm(true)
    setMessage('')
  }

  const openEditForm = (employee) => {
    setEditingId(employee.id)
    setForm({
      firstName: employee.firstName || '',
      lastName: employee.lastName || '',
      email: employee.email || '',
      phoneNumber: employee.phoneNumber || '',
      department: employee.department || '',
      designation: employee.designation || '',
      salary: employee.salary ?? ''
    })
    setShowForm(true)
    setMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const employeeData = {
      ...form,
      salary: Number(form.salary)
    }

    try {
      const response = await apiFetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(employeeData)
        }
      )

      if (!response.ok) {
        throw new Error(
          'Unable to save employee. Please check the details.'
        )
      }

      setMessage(
        editingId
          ? 'Employee updated successfully!'
          : 'Employee added successfully!'
      )

      setShowForm(false)
      setForm(emptyForm)
      setEditingId(null)

      await fetchEmployees()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return
    }

    try {
      const response = await apiFetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Unable to delete employee')
      }

      setMessage('Employee deleted successfully!')
      await fetchEmployees()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const filteredEmployees = employees.filter((employee) =>
  [
    employee.firstName,
    employee.lastName,
    employee.email,
    employee.department,
    employee.designation,
    employee.phoneNumber
  ]
    .join(' ')
    .toLowerCase()
    .includes(search.toLowerCase().trim())
)
  return (
    <div className="employees-page">
      <div className="page-heading">
        <div>
          <h1>Employee Management</h1>
          <p>Manage your organization's employee records.</p>
        </div>

        <button className="primary-button" onClick={openAddForm}>
          + Add Employee
        </button>
      </div>

     {message && (
  <p
    className={
      message.toLowerCase().includes('unable') ||
      message.toLowerCase().includes('failed')
        ? 'error-message'
        : 'success-message'
    }
  >
    {message}
  </p>
)}

      <div className="employee-toolbar">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span>{filteredEmployees.length} Employees</span>
      </div>

      {loading ? (
        <p>Loading employees...</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="7">No employees found.</td>
                </tr>
              ) : (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>
                      {employee.firstName} {employee.lastName}
                    </td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>{employee.designation}</td>
                    <td>
                      ₹{Number(employee.salary).toLocaleString('en-IN')}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-button"
                          onClick={() => openEditForm(employee)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(employee.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>
              {editingId ? 'Edit Employee' : 'Add New Employee'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                {[
                  ['firstName', 'First Name'],
                  ['lastName', 'Last Name'],
                  ['email', 'Email Address'],
                  ['phoneNumber', 'Phone Number'],
                  ['department', 'Department'],
                  ['designation', 'Designation'],
                  ['salary', 'Salary']
                ].map(([name, label]) => (
                  <div key={name} className="form-group">
                    <label>{label}</label>
                    <input
                      type={
                        name === 'salary'
                          ? 'number'
                          : name === 'email'
                            ? 'email'
                            : 'text'
                      }
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      required
                      min={name === 'salary' ? '0.01' : undefined}
                      step={name === 'salary' ? '0.01' : undefined}
                    />
                  </div>
                ))}
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  {editingId ? 'Update Employee' : 'Save Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Employees
