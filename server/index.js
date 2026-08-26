const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Routes
const adminRoutes = require("./routes/adminRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

dotenv.config();

const app = express();

// =====================
// MIDDLEWARE
// =====================
app.use(cors({
  origin: "*",
  credentials: true,
}));

app.use(express.json());

// =====================
// STATIC FILES (React Build)
// =====================
app.use(express.static(path.join(__dirname, "../client/dist")));

// =====================
// API ROUTES
// =====================
console.log("APPOINTMENT ROUTES LOADED");
app.use("/api/appointments", appointmentRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);

// =====================
// CATCH-ALL: Serve React App
// =====================
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

// =====================
// DB CONNECTION
// =====================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err));

mongoose.connection.on("connected", () => {
  console.log("📦 DB Name:", mongoose.connection.name);
});

// =====================
// SERVER
// =====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});