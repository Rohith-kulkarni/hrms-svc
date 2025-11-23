import express from "express";
import * as orgController from "../controllers/organisation.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, orgController.create);
router.get("/", authMiddleware, orgController.getAll);
router.get("/:id", authMiddleware, orgController.getMyOwnOrganisation);
router.put("/:id", authMiddleware, orgController.update);
router.delete("/:id", authMiddleware, orgController.remove);

export default router;
