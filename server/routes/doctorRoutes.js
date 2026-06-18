const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ==========================
// GET ALL DOCTORS
// ==========================
router.get("/", async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select(
      "name email specialization experience"
    );

    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;