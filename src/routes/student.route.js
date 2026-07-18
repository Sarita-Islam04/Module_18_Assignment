const express = require("express");
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/student.controller");

// POST   /api/students      → Create a new student
router.post("/", createStudent);

// GET    /api/students      → Get all students
router.get("/", getAllStudents);

// GET    /api/students/:id  → Get a single student
router.get("/:id", getStudentById);

// PUT    /api/students/:id  → Update a student
router.put("/:id", updateStudent);

// DELETE /api/students/:id  → Delete a student
router.delete("/:id", deleteStudent);

module.exports = router;
