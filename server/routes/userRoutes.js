const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Appointment = require("../models/Appointment");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// ==========================
// GET CURRENT USER PROFILE
// ==========================
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    const totalAppointments = await Appointment.countDocuments({
      userId: req.user._id,
    });

    const upcomingAppointments = await Appointment.countDocuments({
      userId: req.user._id,
      status: "confirmed",
    });

    res.json({
      user,
      totalAppointments,
      upcomingAppointments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================
// GET ALL USERS (ADMIN ONLY)
// ==========================
router.get("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/user", protect, async (req, res) => {
  try {
    const appointments = await Appointment.find({
      userId: req.user._id,
    })
      .populate("doctorId", "name email specialization")
      .sort({ createdAt: -1 });

    res.json({
      appointments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;