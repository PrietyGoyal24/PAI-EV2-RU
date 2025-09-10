require('dotenv').config();   // .env file load karega
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const mealRoutes = require('./routes/mealRoutes');

const app = express();

connectDB();


app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/meals', mealRoutes);


const PORT = process.env.PORT || 5000;

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});