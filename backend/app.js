const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./src/config/db.js");
const residentRoutes = require("./src/routes/residentRoutes");
const authorityRoutes = require("./src/routes/authorityRoutes");
const mailRoutes = require("./src/routes/mailRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");
const alertRoutes = require("./src/routes/alertRoutes.js");
const path = require("path");

dotenv.config();
const app = express();
app.use(express.json({ limit: "1mb" }));

const allowedOrigins = (process.env.CORS_ORIGIN || "").split(",").map((origin) => origin.trim()).filter(Boolean);
app.use(cors({ origin: (origin, callback) => {
  if (!origin || (process.env.NODE_ENV !== "production" && allowedOrigins.length === 0) || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error("Origin is not allowed by CORS"));
} }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "zensafe-api" }));
app.use("/data", express.static(path.join(__dirname, "data")));
app.use("/api/alerts", alertRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/residents", residentRoutes);
app.use("/api/authorities", authorityRoutes);
app.use("/api/mail", mailRoutes);

const PORT = process.env.PORT || 5000;
connectDB().catch((error) => console.error("Database initialization error:", error.message));
app.listen(PORT, () => console.log(`ZenSafe API listening on port ${PORT}`));
