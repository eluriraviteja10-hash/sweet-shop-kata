const express = require('express');
const cors = require('cors');
require('./db'); // initialize database

const authRoutes = require('./routes/authRoutes');
const sweetRoutes = require('./routes/sweetRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Default route
app.get('/', (req, res) => {
  res.json({ message: 'Sweet Shop API Running' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/sweets', sweetRoutes);

module.exports = app;
