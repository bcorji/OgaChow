const express = require("express");
const app = express();

const connectDB = require("./Config/database");
const userRoutes = require("./Routes/UserRoutes");
require('dotenv').config();

// Connect to the database
connectDB();

// Middleware to parse JSON requests
app.use(express.json());

// User routes
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the OgaChow API");
});

// Start the server
const PORT = process.env.PORT || 4050;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});