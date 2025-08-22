import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Contact from './models/contact.js';
import Login from './models/login.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: '*' }));


// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/mydatabase')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));


// POST API for form
app.post('/contact', async (req, res) => {
  try {
    const { name, email, company, project_type, budget, message } = req.body;
    const newContact = new Contact({
      name,
      email,
      company,
      project_type,
      budget,
      message
    });
    await newContact.save();
    res.status(201).json({ success: true, message: 'Contact saved successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST API for login
app.post('/login', async (req, res) => {
  try {
    const { user_id, password } = req.body;
    const user = await Login.findOne({ user_id, password });
    if (user) {
      res.status(200).json({ success: true, message: 'Login successful' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});



app.listen(3000, () => console.log('🚀 Server running on port 3000'));
