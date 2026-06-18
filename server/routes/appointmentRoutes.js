const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// ==========================
// BOOK APPOINTMENT (USER)
// ==========================
router.post("/book", protect, async (req, res) => {
  try {
    const { doctorId, date, time, reason } = req.body;

    const appointment = await Appointment.create({
      userId: req.user._id,   // ✅ MUST BE FROM TOKEN
      doctorId,
      date,
      time,
      reason,
      status: "pending",
    });

    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================
// GET USER APPOINTMENTS
// ==========================
router.get("/user", protect, async (req, res) => {
  try {
    // ✅ DEBUG 1: check logged-in user
    console.log("🔥 LOGGED IN USER ID:", req.user._id);

    const appointments = await Appointment.find({
      userId: req.user._id,
    })
      .populate("doctorId", "name email specialization")
      .sort({ createdAt: -1 });

    // ✅ DEBUG 2: check DB result
    console.log("📦 APPOINTMENTS FOUND:", appointments);

    res.json(appointments);
  } catch (error) {
    console.log("❌ ERROR IN /user:", error);

    res.status(500).json({ message: error.message });
  }
});

// ==========================
// GET DOCTOR APPOINTMENTS (FIXED)
// ==========================
router.get(
  "/doctor",
  protect,
  authorizeRoles("doctor"),
  async (req, res) => {
    try {
      const appointments = await Appointment.find({
        doctorId: req.user._id,
      })
        .populate("userId", "name email")
        .sort({ createdAt: -1 });

      res.json(appointments);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// ==========================
// UPDATE APPOINTMENT STATUS
// ==========================
router.put(
  "/status/:id",
  protect,
  authorizeRoles("doctor"),
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowed = ["confirmed", "rejected", "completed"];
      if (!allowed.includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }

      const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );

      res.json(appointment);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// ==========================
// DELETE APPOINTMENT
// ==========================
router.delete("/:id", protect, async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);

    res.json({
      message: "Appointment cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;