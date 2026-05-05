<template>
  <div class="app-wrapper">
    <!-- Header -->
    <header class="app-header">
      <div class="container py-4">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h1 class="h3 mb-1 text-white fw-bold">
              <i class="bi bi-person-workspace"></i> Employee Management System
            </h1>
            <p class="mb-0 text-white-50 small">
              Vue.js • Axios • MockAPI • Bootstrap 5
            </p>
          </div>
          <div class="d-flex gap-3 flex-wrap">
            <div class="stat-card">
              <div class="stat-value">{{ employees.length }}</div>
              <div class="stat-label">Total Employees</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ totalDepartments }}</div>
              <div class="stat-label">Departments</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">₹{{ avgSalary }}</div>
              <div class="stat-label">Avg. Salary</div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container py-4">
      <!-- Toast Notifications -->
      <div
        class="toast-container position-fixed top-0 end-0 p-3"
        style="z-index: 1100;"
      >
        <div
          v-if="notification.show"
          class="toast show"
          :class="`bg-${notification.type} text-white`"
          role="alert"
        >
          <div class="toast-body d-flex align-items-center">
            <i :class="`bi bi-${notification.icon} me-2 fs-5`"></i>
            <span class="flex-grow-1">{{ notification.message }}</span>
            <button
              type="button"
              class="btn-close btn-close-white ms-2"
              @click="notification.show = false"
            ></button>
          </div>
        </div>
      </div>

      <!-- Error Alert -->
      <div v-if="error" class="alert alert-danger alert-dismissible" role="alert">
        <i class="bi bi-exclamation-triangle-fill"></i>
        <strong>Error:</strong> {{ error }}
        <button type="button" class="btn-close" @click="error = ''"></button>
      </div>

      <!-- Form (Add/Edit) -->
      <EmployeeForm
        :employee-to-edit="selectedEmployee"
        :loading="formLoading"
        @save="handleSave"
        @cancel="cancelEdit"
      />

      <!-- Employee Table -->
      <EmployeeTable
        :employees="employees"
        :loading="tableLoading"
        @edit="editEmployee"
        @delete="deleteEmployee"
        @refresh="fetchEmployees"
      />
    </main>

    <!-- Footer -->
    <footer class="app-footer text-center py-3 mt-5">
      <small class="text-muted">
        Built with <i class="bi bi-heart-fill text-danger"></i> using Vue 3 + Axios + Bootstrap
      </small>
    </footer>
  </div>
</template>

<script>
import EmployeeForm from './components/EmployeeForm.vue'
import EmployeeTable from './components/EmployeeTable.vue'
import EmployeeService from './services/EmployeeService.js'

export default {
  name: 'App',
  components: {
    EmployeeForm,
    EmployeeTable
  },
  data() {
    return {
      employees: [],
      selectedEmployee: null,
      tableLoading: false,
      formLoading: false,
      error: '',
      notification: {
        show: false,
        message: '',
        type: 'success',
        icon: 'check-circle-fill'
      }
    }
  },
  computed: {
    totalDepartments() {
      const deps = new Set(this.employees.map((e) => e.department))
      return deps.size
    },
    avgSalary() {
      if (!this.employees.length) return 0
      const total = this.employees.reduce(
        (sum, emp) => sum + Number(emp.salary || 0),
        0
      )
      return Math.round(total / this.employees.length).toLocaleString('en-IN')
    }
  },
  mounted() {
    this.fetchEmployees()
  },
  methods: {
    // READ - Fetch all employees
    async fetchEmployees() {
      this.tableLoading = true
      this.error = ''
      try {
        const response = await EmployeeService.getAllEmployees()
        this.employees = response.data
      } catch (err) {
        this.handleError(err, 'Failed to fetch employees')
      } finally {
        this.tableLoading = false
      }
    },

    // CREATE / UPDATE - Save handler
    async handleSave(employeeData) {
      this.formLoading = true
      this.error = ''
      try {
        if (employeeData.id) {
          // UPDATE existing employee
          const { id, ...payload } = employeeData
          const response = await EmployeeService.updateEmployee(id, payload)
          const idx = this.employees.findIndex((e) => e.id === id)
          if (idx !== -1) {
            this.employees.splice(idx, 1, response.data)
          }
          this.showNotification('Employee updated successfully!', 'success', 'check-circle-fill')
          this.selectedEmployee = null
        } else {
          // CREATE new employee
          const response = await EmployeeService.createEmployee(employeeData)
          this.employees.push(response.data)
          this.showNotification('Employee added successfully!', 'success', 'check-circle-fill')
        }
      } catch (err) {
        this.handleError(err, 'Failed to save employee')
      } finally {
        this.formLoading = false
      }
    },

    // EDIT - Set selected employee for editing
    editEmployee(employee) {
      this.selectedEmployee = { ...employee }
      // Smooth scroll to top to show the form
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },

    // CANCEL Edit
    cancelEdit() {
      this.selectedEmployee = null
    },

    // DELETE - Remove employee
    async deleteEmployee(id) {
      this.error = ''
      try {
        await EmployeeService.deleteEmployee(id)
        this.employees = this.employees.filter((e) => e.id !== id)
        this.showNotification('Employee deleted successfully!', 'danger', 'trash-fill')
        // Cancel edit mode if the deleted record was being edited
        if (this.selectedEmployee && this.selectedEmployee.id === id) {
          this.selectedEmployee = null
        }
      } catch (err) {
        this.handleError(err, 'Failed to delete employee')
      }
    },

    // Notification helper
    showNotification(message, type = 'success', icon = 'check-circle-fill') {
      this.notification = { show: true, message, type, icon }
      setTimeout(() => {
        this.notification.show = false
      }, 3500)
    },

    // Error handler
    handleError(err, fallback) {
      console.error(err)
      this.error = err.response?.data?.message || err.message || fallback
      this.showNotification(this.error, 'danger', 'exclamation-triangle-fill')
    }
  }
}
</script>

<style>
body {
  background: #f4f6fb;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.app-header {
  background: linear-gradient(135deg, #4361ee 0%, #7209b7 100%);
  box-shadow: 0 4px 20px rgba(67, 97, 238, 0.25);
}
.stat-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 0.6rem 1.1rem;
  text-align: center;
  min-width: 110px;
}
.stat-value {
  color: white;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.2;
}
.stat-label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.app-footer {
  margin-top: auto;
  border-top: 1px solid #e5e7eb;
  background: white;
}
main {
  flex: 1;
}
</style>
