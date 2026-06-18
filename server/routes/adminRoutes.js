const express = require("express");
const router = express.Router();

const {
  createDoctor,
  getAllDoctors,
  deleteDoctor,
  getAllUsers,
  getAnalytics,
} = require("../controllers/adminController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// =========================
// DEBUG (OPTIONAL)
// =========================
console.log("createDoctor:", typeof createDoctor);
console.log("getAllDoctors:", typeof getAllDoctors);
console.log("deleteDoctor:", typeof deleteDoctor);
console.log("getAllUsers:", typeof getAllUsers);
console.log("protect:", typeof protect);

// =========================
// ANALYTICS
// =========================
router.get(
  "/analytics",
  protect,
  authorizeRoles("admin"),
  getAnalytics
);

// =========================
// USERS LIST (🔥 FIX HERE)
// =========================
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);

// =========================
// CREATE DOCTOR
// =========================
router.post(
  "/create-doctor",
  protect,
  authorizeRoles("admin"),
  createDoctor
);

// =========================
// GET DOCTORS
// =========================
router.get(
  "/doctors",
  protect,
  authorizeRoles("admin"),
  getAllDoctors
);

// =========================
// DELETE DOCTOR
// =========================
router.delete(
  "/doctor/:id",
  protect,
  authorizeRoles("admin"),
  deleteDoctor
);

module.exports = router;