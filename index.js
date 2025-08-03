require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const PORT = process.env.PORT || 5000;
const url = process.env.MONGO_URI 
// || "mongodb://localhost:27017/bloghub";
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const blogRoutes = require('./routes/blogRoutes');
const userRoutes = require('./routes/userRoutes');
app.get('/api/ping', (req, res) => res.send('pong'));

app.use('/api/auth', authRoutes)
app.use('/api/blog', blogRoutes)
app.use('/api/user', userRoutes)

mongoose
  .connect(url)
  .then(() => {
    const dbName = mongoose.connection.name;
    console.log(`✅ Connected to MongoDB database: ${dbName}`)
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err.message);
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
