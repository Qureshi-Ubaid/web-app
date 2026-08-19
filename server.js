const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const Contact = require('./models/Contact');

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Static Frontend Files
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/flexfit_gym';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Database connected successfully.'))
  .catch((err) => console.error('MongoDB connection error:', err));

// API Endpoint: Contact Form Submission
app.post('/api/contact', async (req, res) => {
  try {
    const { fname, fphone, fplan, fmsg } = req.body;

    if (!fname || !fphone) {
      return res.status(400).json({ success: false, message: 'Name and Phone number are required.' });
    }

    const newContact = new Contact({
      fullName: fname,
      phone: fphone,
      plan: fplan,
      message: fmsg
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: 'Contact request saved successfully.'
    });
  } catch (error) {
    console.error('Error saving contact request:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error. Please try again later.'
    });
  }
});

// Root Route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});