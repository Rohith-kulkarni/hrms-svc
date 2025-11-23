import express from "express";
import { create } from "../controllers/employees.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/employees/create", authMiddleware, create);

export default router;
