import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Xác thực token JWT
export const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; // "Bearer <token>"
    if (!token) return res.status(401).json({ message: "Chưa đăng nhập" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    if (!req.user)
      return res.status(401).json({ message: "Tài khoản không tồn tại" });

    next();
  } catch {
    res.status(401).json({ message: "Token không hợp lệ" });
  }
};

// Kiểm tra role (dùng sau protect)
// Ví dụ: authorize("admin"), authorize("admin", "staff")
export const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Không có quyền truy cập" });
    }
    next();
  };
