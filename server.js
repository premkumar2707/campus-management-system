require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db/connection');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/students',    require('./routes/students'));
app.use('/api/faculty',     require('./routes/faculty'));
app.use('/api/courses',     require('./routes/courses'));
app.use('/api/attendance',  require('./routes/attendance'));
app.use('/api/marks',       require('./routes/marks'));
app.use('/api/departments', require('./routes/departments'));
app.use('/api/dashboard',   require('./routes/dashboard'));

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🎓 Campus Management System running at http://localhost:${PORT}\n`);
});
