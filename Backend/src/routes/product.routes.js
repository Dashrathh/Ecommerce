import {
  registerProduct,
  UpdateProduct,
  getAllProduct,
  deleteProduct,
  getSingleProduct,
} from "../controller/product.controller.js";

import express from "express";
import authrization from "../middleware/auth.middleware.js";
import checkRole from "../middleware/role.middleware.js";

const router = express.Router();

router.post("/", authrization, checkRole("admin"), registerProduct);
router.get("/", getAllProduct);
router.get("/:productId", getSingleProduct);
router.patch("/:productId", UpdateProduct);

router.delete("/:productId", deleteProduct);

export default router;
