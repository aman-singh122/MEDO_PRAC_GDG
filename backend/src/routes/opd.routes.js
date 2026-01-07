import express from "express";
import { bookOpd, getMyAppointments } from "../controllers/opd.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/book", authMiddleware, bookOpd);
router.get("/my-appointments", authMiddleware, getMyAppointments);

export default router;
