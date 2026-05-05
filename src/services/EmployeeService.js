import axios from 'axios'

// MockAPI Endpoint - Replace this with your own MockAPI URL
// Sign up at https://mockapi.io, create a project, and create a resource named 'employees'
// with these fields: name (string), designation (string), department (string), salary (number)
const API_URL = 'https://69eee99c9163f839f892fae9.mockapi.io/api'

// Create axios instance with default config (handles CORS automatically)
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 10000
})

export default {
  // READ - Fetch all employees
  getAllEmployees() {
    return apiClient.get('/employees')
  },

  // READ - Fetch single employee by ID
  getEmployee(id) {
    return apiClient.get(`/employees/${id}`)
  },

  // CREATE - Add a new employee
  createEmployee(employee) {
    return apiClient.post('/employees', employee)
  },

  // UPDATE - Modify an existing employee
  updateEmployee(id, employee) {
    return apiClient.put(`/employees/${id}`, employee)
  },

  // DELETE - Remove an employee
  deleteEmployee(id) {
    return apiClient.delete(`/employees/${id}`)
  }
}
