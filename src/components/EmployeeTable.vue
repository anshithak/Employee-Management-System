<template>
  <div class="card shadow-sm border-0">
    <div class="card-header bg-dark text-white d-flex justify-content-between align-items-center flex-wrap gap-2">
      <h5 class="mb-0">
        <i class="bi bi-people-fill"></i> Employee Records
        <span class="badge bg-light text-dark ms-2">{{ filteredEmployees.length }}</span>
      </h5>
      <div class="d-flex gap-2 flex-wrap">
        <div class="input-group input-group-sm" style="width: 240px;">
          <span class="input-group-text bg-white">
            <i class="bi bi-search"></i>
          </span>
          <input
            type="text"
            class="form-control"
            placeholder="Search employees..."
            v-model="searchQuery"
          />
        </div>
        <button class="btn btn-sm btn-outline-light" @click="$emit('refresh')" title="Refresh">
          <i class="bi bi-arrow-clockwise"></i>
        </button>
      </div>
    </div>

    <div class="card-body p-0">
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-2 text-muted">Loading employees...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredEmployees.length === 0" class="text-center py-5">
        <i class="bi bi-inbox fs-1 text-muted"></i>
        <p class="mt-2 text-muted mb-0">
          {{ searchQuery ? 'No employees match your search.' : 'No employees yet. Add your first one above!' }}
        </p>
      </div>

      <!-- Table -->
      <div v-else class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th scope="col" class="ps-3">#ID</th>
              <th scope="col">Name</th>
              <th scope="col">Designation</th>
              <th scope="col">Department</th>
              <th scope="col" class="text-end">Salary</th>
              <th scope="col" class="text-center pe-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="employee in filteredEmployees" :key="employee.id">
              <td class="ps-3">
                <span class="badge bg-secondary">{{ employee.id }}</span>
              </td>
              <td>
                <div class="d-flex align-items-center">
                  <div class="avatar-circle me-2">
                    {{ getInitials(employee.name) }}
                  </div>
                  <strong>{{ employee.name }}</strong>
                </div>
              </td>
              <td>{{ employee.designation }}</td>
              <td>
                <span class="badge bg-info-subtle text-info-emphasis">
                  {{ employee.department }}
                </span>
              </td>
              <td class="text-end fw-semibold text-success">
                ₹{{ formatSalary(employee.salary) }}
              </td>
              <td class="text-center pe-3">
                <button
                  class="btn btn-sm btn-outline-warning me-1"
                  @click="$emit('edit', employee)"
                  title="Edit"
                >
                  <i class="bi bi-pencil-fill"></i>
                </button>
                <button
                  class="btn btn-sm btn-outline-danger"
                  @click="confirmDelete(employee)"
                  title="Delete"
                >
                  <i class="bi bi-trash-fill"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmployeeTable',
  props: {
    employees: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['edit', 'delete', 'refresh'],
  data() {
    return {
      searchQuery: ''
    }
  },
  computed: {
    filteredEmployees() {
      if (!this.searchQuery) return this.employees
      const query = this.searchQuery.toLowerCase()
      return this.employees.filter(
        (emp) =>
          emp.name.toLowerCase().includes(query) ||
          emp.designation.toLowerCase().includes(query) ||
          emp.department.toLowerCase().includes(query)
      )
    }
  },
  methods: {
    getInitials(name) {
      if (!name) return '?'
      return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    },
    formatSalary(salary) {
      return Number(salary).toLocaleString('en-IN')
    },
    confirmDelete(employee) {
      if (confirm(`Are you sure you want to delete "${employee.name}"?`)) {
        this.$emit('delete', employee.id)
      }
    }
  }
}
</script>

<style scoped>
.avatar-circle {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #4361ee, #7209b7);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.85rem;
  flex-shrink: 0;
}
.table > tbody > tr:hover {
  background-color: rgba(67, 97, 238, 0.04);
}
</style>
