<template>
  <div class="card shadow-sm border-0 mb-4">
    <div class="card-header bg-gradient text-white" :class="isEditing ? 'bg-warning' : 'bg-primary'">
      <h5 class="mb-0">
        <i :class="isEditing ? 'bi bi-pencil-square' : 'bi bi-person-plus-fill'"></i>
        {{ isEditing ? 'Update Employee' : 'Add New Employee' }}
      </h5>
    </div>
    <div class="card-body">
      <form @submit.prevent="handleSubmit">
        <div class="row g-3">
          <!-- Employee Name -->
          <div class="col-md-6">
            <label for="name" class="form-label fw-semibold">
              <i class="bi bi-person"></i> Full Name
            </label>
            <input
              type="text"
              id="name"
              v-model="form.name"
              class="form-control"
              :class="{ 'is-invalid': errors.name }"
              placeholder="e.g., John Doe"
              required
            />
            <div class="invalid-feedback">{{ errors.name }}</div>
          </div>

          <!-- Designation -->
          <div class="col-md-6">
            <label for="designation" class="form-label fw-semibold">
              <i class="bi bi-briefcase"></i> Designation
            </label>
            <input
              type="text"
              id="designation"
              v-model="form.designation"
              class="form-control"
              :class="{ 'is-invalid': errors.designation }"
              placeholder="e.g., Software Engineer"
              required
            />
            <div class="invalid-feedback">{{ errors.designation }}</div>
          </div>

          <!-- Department -->
          <div class="col-md-6">
            <label for="department" class="form-label fw-semibold">
              <i class="bi bi-building"></i> Department
            </label>
            <select
              id="department"
              v-model="form.department"
              class="form-select"
              :class="{ 'is-invalid': errors.department }"
              required
            >
              <option value="" disabled>-- Select Department --</option>
              <option value="Engineering">Engineering</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
              <option value="IT Support">IT Support</option>
              <option value="Research">Research</option>
            </select>
            <div class="invalid-feedback">{{ errors.department }}</div>
          </div>

          <!-- Salary -->
          <div class="col-md-6">
            <label for="salary" class="form-label fw-semibold">
              <i class="bi bi-currency-rupee"></i> Salary
            </label>
            <input
              type="number"
              id="salary"
              v-model.number="form.salary"
              class="form-control"
              :class="{ 'is-invalid': errors.salary }"
              placeholder="e.g., 50000"
              min="0"
              step="1000"
              required
            />
            <div class="invalid-feedback">{{ errors.salary }}</div>
          </div>

          <!-- Action Buttons -->
          <div class="col-12 d-flex gap-2 mt-3">
            <button
              type="submit"
              class="btn"
              :class="isEditing ? 'btn-warning' : 'btn-primary'"
              :disabled="loading"
            >
              <span v-if="loading" class="spinner-border spinner-border-sm me-1"></span>
              <i v-else :class="isEditing ? 'bi bi-check-circle' : 'bi bi-plus-circle'"></i>
              {{ isEditing ? 'Update Employee' : 'Add Employee' }}
            </button>
            <button
              v-if="isEditing"
              type="button"
              class="btn btn-secondary"
              @click="cancelEdit"
            >
              <i class="bi bi-x-circle"></i> Cancel
            </button>
            <button
              type="button"
              class="btn btn-outline-secondary"
              @click="resetForm"
              v-if="!isEditing"
            >
              <i class="bi bi-arrow-clockwise"></i> Reset
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmployeeForm',
  props: {
    employeeToEdit: {
      type: Object,
      default: null
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['save', 'cancel'],
  data() {
    return {
      form: {
        name: '',
        designation: '',
        department: '',
        salary: null
      },
      errors: {}
    }
  },
  computed: {
    isEditing() {
      return this.employeeToEdit !== null
    }
  },
  watch: {
    employeeToEdit: {
      handler(newVal) {
        if (newVal) {
          this.form = {
            id: newVal.id,
            name: newVal.name,
            designation: newVal.designation,
            department: newVal.department,
            salary: newVal.salary
          }
        } else {
          this.resetForm()
        }
        this.errors = {}
      },
      immediate: true
    }
  },
  methods: {
    validate() {
      this.errors = {}
      let isValid = true

      if (!this.form.name || this.form.name.trim().length < 2) {
        this.errors.name = 'Name must be at least 2 characters'
        isValid = false
      }
      if (!this.form.designation || this.form.designation.trim().length < 2) {
        this.errors.designation = 'Designation is required'
        isValid = false
      }
      if (!this.form.department) {
        this.errors.department = 'Please select a department'
        isValid = false
      }
      if (!this.form.salary || this.form.salary <= 0) {
        this.errors.salary = 'Salary must be a positive number'
        isValid = false
      }
      return isValid
    },
    handleSubmit() {
      if (!this.validate()) return
      this.$emit('save', { ...this.form })
    },
    resetForm() {
      this.form = {
        name: '',
        designation: '',
        department: '',
        salary: null
      }
      this.errors = {}
    },
    cancelEdit() {
      this.resetForm()
      this.$emit('cancel')
    }
  }
}
</script>

<style scoped>
.card-header {
  border-bottom: 3px solid rgba(0, 0, 0, 0.1);
}
.form-label {
  color: #344767;
  font-size: 0.9rem;
}
.form-control:focus,
.form-select:focus {
  border-color: #4361ee;
  box-shadow: 0 0 0 0.2rem rgba(67, 97, 238, 0.15);
}
</style>
