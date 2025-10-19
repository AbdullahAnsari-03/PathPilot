require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

//Connect MongoDB
connectDB();

//Middleware
app.use(cors());
app.use(express.json({limit: '10mb'}));
app.use('/api/auth', require('./routes/auth'))
app.use('/api/roadmap', require('./routes/roadmap'));


//test route
app.get('/', (req,res) => res.send('PathPilot Backend is running!'));

//start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
