import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  name: { type: String, required: true }, // snapshot tên lúc đặt
  price: { type: Number, required: true }, // snapshot giá lúc đặt
  quantity: { type: Number, required: true, min: 1 },
});

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: { type: [orderItemSchema], required: true },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "preparing", "ready", "completed", "cancelled"],
      default: "pending",
    },
    type: {
      type: String,
      enum: ["online", "instore"],
      default: "online",
    },
    note: { type: String, default: "" },
    // Staff/Admin xử lý đơn
    handledBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    // Thời điểm hoàn thành (dùng cho thống kê)
    completedAt: { type: Date },
  },
  { timestamps: true },
);

// Tự set completedAt khi status = "completed"
orderSchema.pre("save", function (next) {
  if (this.isModified("status") && this.status === "completed") {
    this.completedAt = new Date();
  }
  next();
});

export default mongoose.model("Order", orderSchema);
