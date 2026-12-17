const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/user");

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const adminEmail = (
      process.env.ADMIN_EMAIL || "admin@skillbridge.com"
    ).toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";
    const adminName = process.env.ADMIN_NAME || "SkillBridge Admin";

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log(`Admin already exists: ${existingAdmin.email}`);
      process.exit(0);
    }

    await User.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: "admin",
    });

    console.log(`Admin created successfully: ${adminEmail}`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error.message);
    process.exit(1);
  }
};

seedAdmin();