// Chạy 1 lần: node seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const existing = await User.findOne({ email: "admin@cafe.com" });
if (existing) {
  console.log("⚠️  Admin đã tồn tại");
} else {
  await User.create({
    name: "Admin",
    email: "admin@cafe.com",
    password: "admin123",
    role: "admin",
  });
  await User.create({
    name: "Staff Demo",
    email: "staff@cafe.com",
    password: "staff123",
    role: "staff",
  });
  console.log("✅ Đã tạo tài khoản admin & staff");
}

await mongoose.disconnect();
process.exit(0);
