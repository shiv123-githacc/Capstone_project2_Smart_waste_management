
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const { verifyToken, adminOnly } =
    require("./middleware/authMiddleware");

const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);

app.use("/api/reports", reportRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Smart Waste Management API is running");
});

// Protected route - Logged-in users only
app.get("/api/protected", verifyToken, (req, res) => {
    res.json({
        message: "You are successfully authenticated!",
        user: req.user
    });
});

// Admin-only route
app.get("/api/admin", verifyToken, adminOnly, (req, res) => {
    res.json({
        message: "Welcome Admin!"
    });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });
})
.catch((error) => {
    console.log("MongoDB connection error:", error);
});
