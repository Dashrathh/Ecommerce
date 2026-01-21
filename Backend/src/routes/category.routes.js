import express from "express";

import {
  createCategory,
  getAllCategory,
} from "../controller/category.controller.js";

import checkRole from "../middleware/role.middleware.js";
import authrization from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authrization, checkRole("admin"), createCategory);

router.get("/", getAllCategory);

export default router;
