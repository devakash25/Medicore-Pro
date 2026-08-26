const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
require("dotenv").config();

const demoAccounts = [
  {
    name: "Dr. Demo User",
    email: "doctor@medicare.com",
    password: "doc123",
    role: "doctor",
    specialization: "General Physician",
  },
  {
    name: "Patient Demo",
    email: "patient@medicare.com",
    password: "patient123",
    role: "patient",
  },
];

const seedDemoAccounts = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  for (const account of demoAccounts) {
    const existing = await User.findOne({ email: account.email });
    if (existing) {
      console.log(`${account.role} already exists: ${account.email}`);
      continue;
    }

    const hashedPassword = await bcrypt.hash(account.password, 10);
    await User.create({ ...account, password: hashedPassword });
    console.log(`Created ${account.role}: ${account.email} / ${account.password}`);
  }

  console.log("Demo accounts seeded successfully");
  process.exit();
};

seedDemoAccounts();
