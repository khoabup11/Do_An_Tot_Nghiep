
require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
});

const mongoose = require("mongoose");
const User = require("./models/User");

async function createAdmin() {
  try {
    const mongoUri =
      process.env.MONGO_URI ||
      "mongodb://127.0.0.1:27017/DeliCoffee";

    await mongoose.connect(mongoUri);
    console.log("Đã kết nối MongoDB!");

    const email = (process.env.ADMIN_EMAIL || "admin@gmail.com")
      .toLowerCase()
      .trim();

    const existing = await User.findOne({ email });

    if (existing) {
      existing.role = "admin";
      await existing.save();

      console.log("Tài khoản đã tồn tại. Đã cập nhật quyền Admin!");
      console.log("Email:", email);
    } else {
      const password = process.env.ADMIN_PASSWORD;
      const phone = process.env.ADMIN_PHONE;

      if (!password || password.length < 8) {
        throw new Error("Mật khẩu Admin phải có ít nhất 8 ký tự.");
      }

      if (!phone) {
        throw new Error("Chưa thiết lập ADMIN_PHONE.");
      }

      const admin = new User({
        name: "Admin",
        email,
        password,
        phone,
        role: "admin",
        provider: "local",
      });

      await admin.save();

      console.log("Tạo tài khoản Admin thành công!");
      console.log("Email:", email);
      console.log("Mật khẩu đã được mã hóa bằng bcryptjs.");
    }
  } catch (error) {
    console.error("Lỗi tạo Admin:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
