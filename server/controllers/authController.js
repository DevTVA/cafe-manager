import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Tạo JWT token
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

// Trả token + user về client
const sendToken = (user, statusCode, res) => {
  const token = signToken(user._id);
  res.status(statusCode).json({ token, user });
};

// ───────────────────────────────────────
// POST /api/auth/register
// ───────────────────────────────────────
export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password)
      return res
        .status(400)
        .json({ message: "Vui lòng điền đầy đủ thông tin" });

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Email đã được sử dụng" });

    const user = await User.create({ name, email, password, phone });
    sendToken(user, 201, res);
  } catch (err) {
    next(err);
  }
};

// ───────────────────────────────────────
// POST /api/auth/login
// ───────────────────────────────────────
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Vui lòng nhập email và mật khẩu" });

    // +password vì schema đã dùng select:false không cần nhưng toJSON ẩn → dùng lean để lấy raw
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password)))
      return res
        .status(401)
        .json({ message: "Email hoặc mật khẩu không đúng" });

    sendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

// ───────────────────────────────────────
// GET /api/auth/me  (cần protect)
// ───────────────────────────────────────
export const getMe = async (req, res) => {
  res.json(req.user); // req.user đã được set bởi middleware protect
};

// ───────────────────────────────────────
// PUT /api/auth/update-profile  (cần protect)
// ───────────────────────────────────────
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, avatar } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, avatar },
      { new: true, runValidators: true },
    );
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// ───────────────────────────────────────
// PUT /api/auth/change-password  (cần protect)
// ───────────────────────────────────────
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select("+password");
    if (!(await user.comparePassword(currentPassword)))
      return res.status(400).json({ message: "Mật khẩu hiện tại không đúng" });

    user.password = newPassword;
    await user.save(); // trigger pre-save hook để hash lại
    sendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};
