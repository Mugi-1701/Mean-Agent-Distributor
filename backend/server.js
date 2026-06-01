// Main server entry point
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const agentRoutes = require("./routes/agentRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const distributionRoutes = require("./routes/distributionRoutes");
const seedAdmin = require("./seed");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect DB and seed admin user
connectDB()
  .then(() => seedAdmin())
  .catch((err) => console.error("Startup DB error:", err));

// Health Check Route
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Mean Agent Distributor API Running",
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/distributions", distributionRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});