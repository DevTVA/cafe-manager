import express from "express";
import {
  createOrder,
  getOrders,
  getOrder,
  updateStatus,
  deleteOrder,
} from "../controllers/orderController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect); // tất cả order routes đều cần login

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/:id", getOrder);
router.patch("/:id/status", authorize("staff", "admin"), updateStatus);
router.delete("/:id", authorize("admin"), deleteOrder);

export default router;
