import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      enum: ["coffee", "tea", "smoothie", "food", "other"],
      default: "coffee",
    },
    image: { type: String, default: "" },
    isAvailable: { type: Boolean, default: true },
    // Điểm đánh giá trung bình (tính toán từ reviews)
    avgRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("Product", productSchema);
