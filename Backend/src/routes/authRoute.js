import express from "express";
import authController from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", authController.signupPost);
router.post("/login", authController.loginPost);
router.post("/logout", authController.logoutPost)
;
export default router