const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;
const usersRouter = require('./routes'); // Import routes

app.use('/routes', usersRouter);

app.use(express.json());
require('dotenv').config(); 

const { MongoClient } = require('mongodb');
const dbURI = process.env.MONGO_URI; 


mongoose.connect(dbURI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));


app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
