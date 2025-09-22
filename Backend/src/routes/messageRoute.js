import express from "express";
import { protectedRoute } from "../middlewares/authMiddleware.js";
import messageController from "../controllers/messageController.js";

const router = express.Router();

router.get("/users", protectedRoute, messageController.getUsersForSidebar)
router.get("/:id", protectedRoute, messageController.getMessages)
router.post("/send/:id", protectedRoute, messageController.sendMessages)

export default router