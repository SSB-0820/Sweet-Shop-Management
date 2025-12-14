const express = require("express");
const authRoutes = require("./routes/authRoutes");
const sweetRoutes = require("./routes/sweetRoutes");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({ status: "OK" });
});

app.use("/api/auth", authRoutes);

app.use("/api/sweets", sweetRoutes);

module.exports = app;