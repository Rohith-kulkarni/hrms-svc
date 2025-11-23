import express from "express";
import {
  create,
  getAll,
  update,
  remove,
  assign,
  unassign,
} from "../controllers/teams.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

// CRUD
router.get("/", authMiddleware, getAll);
router.post("/", authMiddleware, create);
router.put("/:id", authMiddleware, update);
router.delete("/:id", authMiddleware, remove);

// Assign + Unassign employees
router.post("/:teamId/assign", authMiddleware, assign);
router.delete("/:teamId/unassign", authMiddleware, unassign);

export default router;
