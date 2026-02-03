import express from "express";
import { getUserDetail } from "../controllers/userControllers.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

// get User detail api
// GET /api/v1/users
router.get("/", auth, getUserDetail);

export default router;
