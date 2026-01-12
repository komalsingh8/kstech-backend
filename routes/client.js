import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { submitRequirement } from "../controllers/clientController.js";

const router = express.Router();

// Submit client requirement (logged-in user)
router.post("/submit", protect, submitRequirement);

export default router;
