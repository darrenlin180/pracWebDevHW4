const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;
const usersRouter = require('./routes'); // Import routes

// Use the routes for a specific path
app.use('/api/users', usersRouter);

app.use(express.json());

// Replace <your_connection_string> with your actual MongoDB connection string
const dbURI = 'mongodb+srv://darrenlin180_db_user:jfJeHr0Wz19RZG2d@cluster0.fykip5v.mongodb.net/?appName=Cluster0';

mongoose.connect(dbURI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));


app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
