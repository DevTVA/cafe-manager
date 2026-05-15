import express from "express";
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleAvailable,
} from "../controllers/productController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

const adminOnly = [protect, authorize("admin")];

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", ...adminOnly, createProduct);
router.put("/:id", ...adminOnly, updateProduct);
router.delete("/:id", ...adminOnly, deleteProduct);
router.patch("/:id/toggle", ...adminOnly, toggleAvailable);

export default router;
