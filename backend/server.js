// Main server entry point
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const agentRoutes = require('./routes/agentRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const distributionRoutes = require('./routes/distributionRoutes');
const seedAdmin = require('./seed');

const app = express();

// Middleware
app.use(express.json()); // parse JSON bodies
app.use(cors()); // enable CORS

app.get("/", (req, res) => {
  res.send("Backend Running");
});

// Connect to DB and seed admin user
connectDB()
  .then(() => seedAdmin())
  .catch((err) => console.error('Startup DB error', err));

// Centralized route registration
app.use('/api/auth', authRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/distributions', distributionRoutes);

// Basic health route
app.get('/', (req, res) => res.send({ status: 'ok' }));

// Generic error handler for unhandled routes / errors
app.use((err, req, res, next) => {
  console.error('Unhandled error', err);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
