const Appointment = require("../models/Appointment");

exports.bookAppointment = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("USER:", req.user); // 🔥 IMPORTANT CHECK

    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const appointment = await Appointment.create({
      userId: req.user._id,
      doctorId: req.body.doctorId,
      date: req.body.date,
      time: req.body.time,
      reason: req.body.reason,
      status: "pending",
    });

    res.status(201).json(appointment);
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};