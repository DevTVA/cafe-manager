import mongoose from "mongoose";
import Product from "./Product.js";

const reviewSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: "" },
  },
  { timestamps: true },
);

// Mỗi customer chỉ review 1 lần / 1 sản phẩm / 1 đơn hàng
reviewSchema.index({ customer: 1, product: 1, order: 1 }, { unique: true });

// Sau khi save/delete review → cập nhật avgRating trên Product
async function updateProductRating(productId) {
  const stats = await mongoose
    .model("Review")
    .aggregate([
      { $match: { product: productId } },
      {
        $group: {
          _id: "$product",
          avg: { $avg: "$rating" },
          count: { $sum: 1 },
        },
      },
    ]);
  if (stats.length > 0) {
    await Product.findByIdAndUpdate(productId, {
      avgRating: Math.round(stats[0].avg * 10) / 10,
      reviewCount: stats[0].count,
    });
  } else {
    await Product.findByIdAndUpdate(productId, {
      avgRating: 0,
      reviewCount: 0,
    });
  }
}

reviewSchema.post("save", function () {
  updateProductRating(this.product);
});

reviewSchema.post("findOneAndDelete", function (doc) {
  if (doc) updateProductRating(doc.product);
});

export default mongoose.model("Review", reviewSchema);
