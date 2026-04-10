const express = require("express");
const cors = require("cors");
const path = require("path");

const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Static folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api", uploadRoutes);

// Health check route
app.get("/", (req, res) => {
    res.json({ message: "Server Running 🚀" });
});

module.exports = app;