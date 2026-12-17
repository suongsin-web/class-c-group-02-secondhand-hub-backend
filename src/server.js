require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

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

// Health route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'secondhand-hub-backend',
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});