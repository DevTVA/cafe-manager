import express from "express";
import {
  getOverview,
  getRevenue,
  getTopProducts,
  getOrdersByStatus,
} from "../controllers/statsController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();
router.use(protect, authorize("admin"));

router.get("/overview", getOverview);
router.get("/revenue", getRevenue);
router.get("/top-products", getTopProducts);
router.get("/orders-by-status", getOrdersByStatus);

export default router;
