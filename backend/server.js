require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const tasksRouter = require('./routes/tasks');

const app = express();
connectDB();

app.use(cors()); // allow all origins (for dev). Configure in prod.
app.use(express.json()); // parse JSON bodies

app.use('/api/tasks', tasksRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


