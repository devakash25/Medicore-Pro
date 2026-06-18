const User = require("../models/User");
const bcrypt = require("bcryptjs");
const Appointment = require("../models/Appointment");

// CREATE DOCTOR
const createDoctor = async (req, res) => {
  try {
    const { name, email, specialization } = req.body;

    const password = "doc123";
    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "doctor",
      specialization,
    });

    res.json({
      message: "Doctor created",
      doctor,
      tempPassword: password,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL DOCTORS
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE DOCTOR
const deleteDoctor = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// GET ALL USERS (ADMIN)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({
  role: { $in: ["user", "patient"] }
}).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "patient",
    });

    const totalDoctors = await User.countDocuments({
      role: "doctor",
    });

    const totalAppointments =
      await Appointment.countDocuments();

    const pendingAppointments =
      await Appointment.countDocuments({
        status: "pending",
      });

    const confirmedAppointments =
      await Appointment.countDocuments({
        status: "confirmed",
      });

    const completedAppointments =
      await Appointment.countDocuments({
        status: "completed",
      });

    res.json({
      totalUsers,
      totalDoctors,
      totalAppointments,
      pendingAppointments,
      confirmedAppointments,
      completedAppointments,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createDoctor,
  getAllDoctors,
  deleteDoctor,
  getAllUsers,
  getAnalytics,
};


