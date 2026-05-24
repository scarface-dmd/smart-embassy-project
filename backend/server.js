// Load environment variables immediately at the very top
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Connect to Database
connectDB().then(() => {
  const seedAdmin = require('./config/seedAdmin');
  seedAdmin();
});

const app = express();

// Middlewares
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:5173',
      'https://smart-embassy-project.vercel.app',
      'https://smart-embassy-project-35ukjvp-mrm-afkar-s-projects.vercel.app'
    ];

    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else if (origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json());

// Mount Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/complaints', require('./routes/complaints'));
app.use('/api/emergencies', require('./routes/emergencies'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/videos', require('./routes/videos'));
app.use('/api/youtube', require('./routes/youtube'));

// Root Route
app.get('/', (req, res) => {
  res.json({ message: "Welcome to AI-Based Smart Embassy Support API" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
