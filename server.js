require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dns = require('dns')

dns.setServers(['8.8.8.8', '1.1.1.1']);

const contactRoutes = require('./routes/contact');
const adminAuthRoutes = require('./routes/adminAuth');
const adminSubmissionRoutes = require('./routes/adminSubmissions');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/contact', contactRoutes);
app.use('/api/admin/login', adminAuthRoutes);
app.use('/api/admin/submissions', adminSubmissionRoutes);

const PORT = process.env.PORT || 5000;
console.log("MONGO_URI:", process.env.MONGO_URI);


app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`NexusWeb API running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  });
