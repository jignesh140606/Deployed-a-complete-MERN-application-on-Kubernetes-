const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Make sure this is required

const app = express();

// SETUP MIDDLEWARE
app.use(cors()); // Use CORS first
app.use(express.json()); // Then use express.json

// CONNECT to MONGODB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo-service:27017/mydatabase';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

// DEFINE ROUTES
app.use('/api/students', require('./routes/students'));

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));