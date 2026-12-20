const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Import routes
const authRoutes = require("./routes/authRoutes");
const donationRoutes = require("./routes/donationRoutes");
const requirementRoutes = require("./routes/requirementRoutes");
const matchRoutes = require("./routes/matchRoutes");
const fulfillmentRoutes = require("./routes/fulfillmentRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const imageRoutes = require("./routes/imageRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Register API routes
app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/requirements", requirementRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/fulfillments", fulfillmentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/images", imageRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to WarmConnect Backend!");
});

// Start server
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`WarmConnect server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

startServer();