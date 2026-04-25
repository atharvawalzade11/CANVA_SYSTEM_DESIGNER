const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const diagramRoutes = require('./routes/diagrams');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/diagrams', diagramRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'System Design Visualizer API running' });
});

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/system-design-visualizer';
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
