const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("E-Commerce Backend is Running!");
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((err) => {
    console.log("MongoDB Error:", err.message);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log("Server running on http://localhost:3000");
});