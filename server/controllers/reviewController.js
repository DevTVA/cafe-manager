import Review from "../models/Review.js";
import Order from "../models/Order.js";

// POST /api/reviews
export const createReview = async (req, res, next) => {
  try {
    const { product, order: orderId, rating, comment } = req.body;

    // Kiểm tra đơn hàng thuộc về customer và đã completed
    const order = await Order.findOne({
      _id: orderId,
      customer: req.user._id,
      status: "completed",
    });
    if (!order)
      return res
        .status(400)
        .json({ message: "Chỉ được đánh giá đơn hàng đã hoàn thành" });

    // Kiểm tra sản phẩm có trong đơn không
    const inOrder = order.items.some((i) => i.product.toString() === product);
    if (!inOrder)
      return res
        .status(400)
        .json({ message: "Sản phẩm không có trong đơn hàng" });

    const review = await Review.create({
      customer: req.user._id,
      product,
      order: orderId,
      rating,
      comment,
    });
    await review.populate("customer", "name avatar");
    res.status(201).json(review);
  } catch (err) {
    if (err.code === 11000)
      return res
        .status(400)
        .json({ message: "Bạn đã đánh giá sản phẩm này rồi" });
    next(err);
  }
};

// GET /api/reviews/product/:productId  – public
export const getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate("customer", "name avatar")
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/reviews/:id  – admin only
export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review)
      return res.status(404).json({ message: "Không tìm thấy đánh giá" });
    res.json({ message: "Đã xóa đánh giá" });
  } catch (err) {
    next(err);
  }
};
