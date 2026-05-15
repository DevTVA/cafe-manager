// Middleware bắt lỗi tập trung – đặt cuối cùng trong server.js
const errorHandler = (err, req, res, next) => {
  console.error("❌", err.message);

  // Lỗi validation Mongoose
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  // Lỗi duplicate key (email trùng, ...)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({ message: `${field} đã tồn tại` });
  }

  // Lỗi CastError (ObjectId sai format)
  if (err.name === "CastError") {
    return res.status(400).json({ message: "ID không hợp lệ" });
  }

  res.status(err.status || 500).json({ message: err.message || "Lỗi server" });
};

export default errorHandler;
