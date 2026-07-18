# Module 18 Assignment – Student Management REST API

A well-structured REST API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** following a proper project architecture. This is the Module 18 Assignment for the MERN Stack Development course.

---

## 📁 Project Structure

```
module18_assignment/
├── .env                          # Environment variables (not committed to Git)
├── .env.example                  # Template for environment variables
├── .gitignore
├── package.json
└── src/
    ├── server.js                 # Entry point – connects DB and starts server
    ├── app.js                    # Express app, middleware, and routes
    ├── config/
    │   └── db.js                 # MongoDB connection via Mongoose
    ├── models/
    │   └── Student.js            # Student schema with full validation
    ├── controllers/
    │   └── student.controller.js # CRUD business logic for all 5 endpoints
    ├── routes/
    │   └── student.route.js      # Route definitions mapped to controllers
    ├── middleware/
    │   ├── requestLogger.js      # Logs every HTTP request with method & URL
    │   ├── notFound.js           # 404 handler for unknown routes
    │   └── errorHandler.js       # Global error handling middleware
    ├── utils/
    │   └── logger.js             # Console logger utility
    └── uploads/                  # Folder for file uploads (optional)
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/Rayeen-Rahman/Module-18-Assignment.git
cd Module-18-Assignment
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env` and update your `MONGO_URI`.

### 4. Start MongoDB
Make sure MongoDB is running locally:
```bash
mongod
```

### 5. Start the development server
```bash
npm run dev
```

Server will run at `http://localhost:5000`

---

## 📌 Student Model Fields

| Field | Type | Required | Notes |
|---|---|:---:|---|
| `fullName` | String | ✅ | Student's full name |
| `email` | String | ✅ | Must be unique, validated format |
| `phoneNumber` | String | ✅ | Contact number |
| `course` | String | ✅ | e.g., "BSc Computer Science" |
| `department` | String | ✅ | e.g., "Engineering" |
| `semester` | Number | ✅ | Between 1 and 12 |
| `address` | String | ❌ | Optional home address |
| `createdAt` | Date | Auto | Added by `timestamps: true` |

---

## 📌 API Endpoints

| # | Method | Endpoint | Description |
|---|---|---|---|
| 1 | `POST` | `/api/students` | Create a new student |
| 2 | `GET` | `/api/students` | Get all students |
| 3 | `GET` | `/api/students/:id` | Get a single student by ID |
| 4 | `PUT` | `/api/students/:id` | Update a student |
| 5 | `DELETE` | `/api/students/:id` | Delete a student |

---

## 📋 API Response Format

### ✅ Success Response
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": { }
}
```

### ❌ Error Response
```json
{
  "success": false,
  "message": "Student not found"
}
```

---

## 🧪 Sample Requests (Postman)

### Create a Student
```http
POST /api/students
Content-Type: application/json

{
  "fullName": "Ahmed Rahman",
  "email": "ahmed@example.com",
  "phoneNumber": "01712345678",
  "course": "BSc Computer Science",
  "department": "Engineering",
  "semester": 4,
  "address": "Dhaka, Bangladesh"
}
```

### Get All Students
```http
GET /api/students
```

### Get Student by ID
```http
GET /api/students/64a1f2c3...
```

### Update a Student
```http
PUT /api/students/64a1f2c3...
Content-Type: application/json

{
  "fullName": "Ahmed Rahman Updated",
  "semester": 5
}
```

### Delete a Student
```http
DELETE /api/students/64a1f2c3...
```
