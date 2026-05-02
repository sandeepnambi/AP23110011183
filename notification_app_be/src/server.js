const express = require('express');
const cors = require('cors');
const { log } = require('./utils/logger');
const loggingMiddleware = require('./middleware/logging');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(loggingMiddleware);

// Health check route
app.get('/health', (req, res) => {
  log('backend', 'debug', 'service', 'Health check performed');
  res.status(200).json({ status: 'UP' });
});

// Example route using "controller" package
app.get('/api/notifications', (req, res) => {
  try {
    log('backend', 'info', 'controller', 'Fetching notifications list');
    // Simulate DB fetch
    res.json({ message: 'Success', data: [] });
  } catch (error) {
    log('backend', 'error', 'handler', `Failed to fetch notifications: ${error.message}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Example route demonstrating database error
app.get('/api/test-db-error', (req, res) => {
  log('backend', 'fatal', 'db', 'Critical database connection failure');
  res.status(500).json({ error: 'Database connection failed' });
});

// Example route demonstrating data type mismatch in handler
app.post('/api/test-type-error', (req, res) => {
  const { isActive } = req.body;
  if (typeof isActive !== 'boolean') {
    log('backend', 'error', 'handler', 'received string, expected bool');
    return res.status(400).json({ error: 'Invalid data type' });
  }
  res.status(200).json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  log('backend', 'info', 'config', `Server started on port ${PORT}`);
});
