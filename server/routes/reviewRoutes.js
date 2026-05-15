import express from "express";
import {
  createReview,
  getProductReviews,
  deleteReview,
} from "../controllers/reviewController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/product/:productId", getProductReviews);
router.post("/", protect, authorize("customer"), createReview);
router.delete("/:id", protect, authorize("admin"), deleteReview);

export default router;
