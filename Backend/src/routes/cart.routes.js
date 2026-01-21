import {
  addToCart,
  updateCartItem,
  deleteProduct,
  getMyCart,
} from "../controller/cart.controller.js";

import express from "express";
import authrization from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/add", authrization, addToCart);
router.get("/", authrization, getMyCart);
router.put("/upadate", authrization, updateCartItem);
router.delete("/remove/:productId", authrization, deleteProduct);

export default router;
