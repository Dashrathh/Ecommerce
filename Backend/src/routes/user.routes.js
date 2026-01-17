import {
  registerUser,
  LoginUser,
  LogoutUser,
} from "../controller/user.controller.js";

import authrization from "../middleware/auth.middleware.js";
import express, { Router } from "express";

const router = express.Router();

router.post("/register", registerUser);
router.post("/Login", LoginUser);
router.post("/logout", authrization, LogoutUser);

export default router;
