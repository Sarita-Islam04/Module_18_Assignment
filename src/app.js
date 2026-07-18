const express = require("express");
const cors = require("cors");
const requestLogger = require("./middleware/requestLogger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const studentRoutes = require("./routes/student.route");

const app = express();

// ── Core Middleware ────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Request Logger Middleware ─────────────────────────────────────────────────
app.use(requestLogger);

// ── Health Check ──────────────────────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Management API is running",
  });
});

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api/students", studentRoutes);

// ── 404 Not Found Middleware ──────────────────────────────────────────────────
app.use(notFound);

// ── Global Error Handler Middleware ──────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
