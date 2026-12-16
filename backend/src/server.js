
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const galleryRoutes = require('./routes/galleryRoutes');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
}));

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Igloo Mehandi Art API is running.',
  });
});

app.use('/api/gallery', galleryRoutes);

app.use((error, req, res, next) => {
  console.error('Server error:', error.message);

  res.status(400).json({
    success: false,
    message: error.message || 'Request failed.',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
