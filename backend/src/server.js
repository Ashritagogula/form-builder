const express = require('express');
const cors = require('cors');
require('dotenv').config();

// import routes
const formRoutes = require('./formRoutes');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.API_PORT || 8080;

// health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: "healthy" });
});

// connect form routes
app.use('/api/form', formRoutes);

// test route
app.get('/', (req, res) => {
  res.send("Backend is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});