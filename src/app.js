const express = require('express');
const cors = require('cors');
const { pool } = require('./config/db');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || '*',
  })
);
app.use(express.json());

// Base route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'SecondHand Hub API',
    health: '/api/health',
  });
});

// Health check route (verifies MySQL connection)
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'secondhand-hub-backend',
      database: 'connected',
    });
  } catch (err) {
    console.error('Health check database error:', err.message);
    res.status(503).json({
      status: 'error',
      service: 'secondhand-hub-backend',
      database: 'disconnected',
    });
  }
});

// Mount items routes here once src/routes/items.routes.js is added in #19:
// const itemsRoutes = require('./routes/items.routes');
// app.use('/api/items', itemsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;