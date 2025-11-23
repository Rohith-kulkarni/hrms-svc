# 🏢 Organisation Management Backend (Node.js + Express + TypeORM)

A complete backend system for managing **Users, Organisations, Employees, Teams, Logs, Authentication**, and API routes.

This API serves as the backend for the Organisation Management Frontend.

---

## 🚀 Features

- User Signup & Login with JWT
- Role-based auth (if added)
- Organisation CRUD
- Employees CRUD
- Teams CRUD
- Assign & Unassign employees to teams
- Logging (audit logs)
- Middleware for authentication
- Database models using TypeORM
- PostgreSQL (or your DB)

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **TypeORM**
- **PostgreSQL / MySQL**
- **JWT Authentication**
- **dotenv**
- **bcrypt**

---

## 📂 Folder Structure

```
src/
 ├── controllers/
 ├── services/
 ├── middleware/
 │   └── auth.middleware.js
 ├── entities/
 ├── routes/
 ├── utils/
 ├── data-source.js
 └── server.js
```

---

## ⚙️ Installation

### 1️⃣ Clone the repo

```sh
git clone https://github.com/Rohith-kulkarni/hrms-svc
cd hrms-svc
```

### 2️⃣ Install dependencies

```sh
npm install
```

---

## 🌍 Environment Variables

Create a `.env` in the backend root:

```
PORT=5000
JWT_SECRET=your-secret-key

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=yourpassword
DB_DATABASE=organisation_db
```

---

## 🗃️ Database Setup

Update `data-source.js` accordingly:

```js
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  synchronize: true,
  entities: ["src/entities/*.js"],
});
```

---

## ▶️ Run the Backend

### Development Mode

```sh
npm run dev
```

### Production Mode

```sh
npm start
```

---

## 🔐 Authentication

### Login returns:

```json
{
  "token": "jwt-token",
  "user": { ... }
}
```

### Protected routes use middleware:

```js
router.get("/employees", authMiddleware, employeeController.getAll);
```

---

## 📡 Main API Endpoints

### 👤 **Auth**

| Method | Route              | Description |
| ------ | ------------------ | ----------- |
| POST   | `/api/auth/signup` | Register    |
| POST   | `/api/auth/login`  | Login       |

---

### 🏢 **Organisation**

| Method | Route                   | Description      |
| ------ | ----------------------- | ---------------- |
| GET    | `/api/organisation/:id` | Get organisation |
| GET    | `/api/organisation/me`  | Dashboard data   |
| POST   | `/api/organisation`     | Create           |
| PUT    | `/api/organisation/:id` | Update           |
| DELETE | `/api/organisation/:id` | Delete           |

---

### 👨‍💼 **Employees**

| Method | Route                   |
| ------ | ----------------------- |
| GET    | `/api/employees`        |
| POST   | `/api/employees/create` |
| GET    | `/api/employees/:id`    |
| PUT    | `/api/employees/:id`    |
| DELETE | `/api/employees/:id`    |

---

### 👥 **Teams**

| Method | Route                         |
| ------ | ----------------------------- |
| GET    | `/api/teams`                  |
| POST   | `/api/teams/create`           |
| PUT    | `/api/teams/:id`              |
| DELETE | `/api/teams/:id`              |
| POST   | `/api/teams/:teamId/assign`   |
| POST   | `/api/teams/:teamId/unassign` |

---

### 📜 **Logs**

| Method | Route                                 |
| ------ | ------------------------------------- |
| GET    | `/api/logs` (optional if implemented) |

---

## 📝 Logging

The system logs:

- Employee create/update/delete
- Team actions
- Organisation updates
- Assign/Unassign events

Logs stored in `logs` table:

- action
- userId
- organisationId
- meta (JSON)
- timestamp

---

## ⚠️ Common Errors

### ❌ `invalid input syntax for type integer: "me"`

Fix frontend to send:

```
/api/organisation/${organisationId}
```

### ❌ 500 “Organisation undefined”

Ensure:

```js
import { Organisation } from "../entities/Organisation.js";
```

---

## ✨ Author

Rohith Kumar
GitHub: https://github.com/Rohith-kulkarni  
Email: sairohitkulkarni839@gmail.com
