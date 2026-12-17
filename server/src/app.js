const express = require('express');
const cors = require('cors');
require('dotenv').config();

const announcementRoutes = require('./routes/announcement.routes');

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL
}));
app.use(express.json());

app.use('/api/announcements', announcementRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

module.exports = app;