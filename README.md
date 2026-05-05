<img width="1987" height="885" alt="Screenshot 2026-05-05 104946" src="https://github.com/user-attachments/assets/b3ca2e73-91aa-4424-bb55-f2aaa4198ecc" />
<img width="1555" height="1241" alt="Screenshot 2026-05-05 104905" src="https://github.com/user-attachments/assets/ac794c90-dbe9-42e2-b9e5-275ae2247171" />
<img width="2178" height="1178" alt="Screenshot 2026-05-05 104721" src="https://github.com/user-attachments/assets/67ea0214-364b-4084-a2cf-13b512830d98" />
# Employee Management System (Vue.js + Axios + MockAPI + Bootstrap)

A dynamic, full-featured Employee Management Web Application built with **Vue 3**, **Axios**, **MockAPI**, and **Bootstrap 5** that performs complete **CRUD** operations.

## 📋 Features

- ✅ **Create** — Add new employees with form validation
- ✅ **Read** — View all employees in a responsive, searchable table
- ✅ **Update** — Edit employee records in-place
- ✅ **Delete** — Remove employees with confirmation
- 🔍 **Live Search** — Filter employees by name, designation, or department
- 📊 **Live Stats** — Total employees, departments, average salary
- 🎨 **Responsive UI** — Bootstrap 5 with modern gradients and animations
- 🔔 **Toast Notifications** — Real-time feedback for every action
- ⚡ **Loading States** — Spinners during API calls

## 🗂️ Employee Data Fields

| Field | Type | Description |
|-------|------|-------------|
| `id` | Auto-generated | Employee ID (auto by MockAPI) |
| `name` | String | Employee's full name |
| `designation` | String | Job title (e.g., Software Engineer) |
| `department` | String | Department name |
| `salary` | Number | Annual / monthly salary |

## 🛠️ Tech Stack

- **Frontend Framework:** Vue 3 (Composition + Options API)
- **Build Tool:** Vite
- **HTTP Client:** Axios
- **Backend (Mock):** [MockAPI.io](https://mockapi.io)
- **Styling:** Bootstrap 5 + Bootstrap Icons
- **CORS:** Handled automatically by MockAPI

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** v16 or higher
- **npm** v8 or higher

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/employee-management-system.git
cd employee-management-system
```

### 2. Install dependencies

```bash
npm install
```

This installs:
- `vue` — Vue 3 framework
- `axios` — HTTP client for API requests
- `bootstrap` — CSS framework
- `bootstrap-icons` — Icon library
- `vite` + `@vitejs/plugin-vue` — Build tool

### 3. Set up MockAPI (Backend)

1. Sign up at [https://mockapi.io](https://mockapi.io) (free).
2. Create a new project.
3. Add a new resource named **`employees`** with these fields:

   | Field | Type |
   |-------|------|
   | name | String (faker: `name.firstName`) |
   | designation | String |
   | department | String |
   | salary | Number |

4. Copy your endpoint URL (looks like `https://xxxxx.mockapi.io/api/v1/employees`).
5. Open `src/services/EmployeeService.js` and replace the `API_URL` with your endpoint:

   ```js
   const API_URL = 'https://YOUR-PROJECT-ID.mockapi.io/api/v1/employees'
   ```

### 4. Run the development server

```bash
npm run dev
```

The app will open at `http://localhost:5173`.

### 5. Build for production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
employee-management-system/
├── index.html                       # HTML entry point
├── package.json                     # Dependencies & scripts
├── vite.config.js                   # Vite configuration
├── README.md                        # This file
└── src/
    ├── main.js                      # Vue app bootstrap + Bootstrap imports
    ├── App.vue                      # Root component (state + handlers)
    ├── components/
    │   ├── EmployeeForm.vue         # Add/Edit form with validation
    │   └── EmployeeTable.vue        # Searchable table with actions
    └── services/
        └── EmployeeService.js       # Axios API client (CRUD methods)
```

## 🎯 CRUD Operation Mapping

| Operation | HTTP Method | Endpoint | Service Method |
|-----------|-------------|----------|----------------|
| Create | `POST` | `/employees` | `createEmployee()` |
| Read All | `GET` | `/employees` | `getAllEmployees()` |
| Read One | `GET` | `/employees/:id` | `getEmployee()` |
| Update | `PUT` | `/employees/:id` | `updateEmployee()` |
| Delete | `DELETE` | `/employees/:id` | `deleteEmployee()` |

## 🧪 How to Test the Application

1. Run `npm run dev`.
2. **Create:** Fill in the form at the top and click "Add Employee".
3. **Read:** All employees appear in the table below.
4. **Search:** Use the search box in the table header.
5. **Update:** Click the yellow pencil icon on any row, edit fields, click "Update Employee".
6. **Delete:** Click the red trash icon and confirm.

## 📸 Expected Output

A fully responsive single-page application with:
- Gradient header showing live statistics
- Form panel for add/edit operations
- Searchable employee table with action buttons
- Toast notifications for every CRUD action

## 📝 License

MIT — Built as an academic assignment for **CBIT, BE/BTech (CSE3), IV-Semester WP Course**.
