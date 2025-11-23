import express from "express";
import * as empController from "../controllers/employees.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, empController.create);
router.get("/", authMiddleware, empController.getAll);
router.get("/:id", authMiddleware, empController.getOne);
router.put("/:id", authMiddleware, empController.update);
router.delete("/:id", authMiddleware, empController.remove);

export default router;
