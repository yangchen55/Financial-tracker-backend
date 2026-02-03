import express from "express";
import { login, signup } from "../controllers/authControllers.js";

const router = express.Router();

// Auth request
// signup api
// POST /api/v1/auth/signup
router.post("/signup", signup);

// login api
// POST /api/v1/auth/login
router.post("/login", login);

export default router;
