// server.js
const express = require("express");
const app = express();

// middleware to parse JSON
app.use(express.json());

// import routes
const studentRoutes = require("./routes/students");

// use routes for /students
app.use("/students", studentRoutes);

// home route (optional)
app.get("/", (req, res) => {
    res.send("Student Record API is running 🚀");
});

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});