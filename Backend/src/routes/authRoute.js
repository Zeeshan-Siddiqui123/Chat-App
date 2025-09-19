import express from "express";
import authController from "../controllers/authController.js";
import { protectedRoute } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/signup", authController.signupPost);
router.get("/getusers", authController.getAllUsers);
router.post("/login", authController.loginPost);
router.post("/logout", authController.logoutPost);
router.put("/updateprofile", protectedRoute, authController.updateProfile)

export default router