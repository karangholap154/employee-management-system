# Employee Management System

A modern, responsive **Employee Management System** built with **React (frontend)** and **Node.js + Express + PostgreSQL (backend)**.
Features clean UI with **Tailwind CSS** and Poppins font for a professional look.

---

## 🚀 Features

* Add, edit, and delete employee records
* Responsive design: **Mobile card view** & **Desktop table view**
* PostgreSQL database for secure and fast data handling
* Modern UI with Tailwind CSS & Poppins font
* REST API with Express backend

---

## 🛠 Tech Stack

### Frontend:

* React.js
* Tailwind CSS
* Axios
* React Router

### Backend:

* Node.js
* Express.js
* PostgreSQL

---

## 📂 Project Structure

```plaintext
employee-management-system/
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── config/
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
└── README.md
```

---

# ⚙️ Setup & Installation

## 1️⃣ Clone the repository

```bash
git clone https://github.com/karangholap154/employee-management-system.git
cd employee-management-system
```

## 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=emp_user
DB_PASSWORD=emp_pass
DB_NAME=employee_db
```

Run backend:

```bash
npm run dev
```

---

## 3️⃣ Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

---

# 📬 API Endpoints

| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| GET    | `/employees`     | Get all employees  |
| GET    | `/employees/:id` | Get employee by ID |
| POST   | `/employees`     | Add new employee   |
| PUT    | `/employees/:id` | Update employee    |
| DELETE | `/employees/:id` | Delete employee    |

---

# 📄 License

This project is licensed under the MIT License.
