import express from "express";
import {
  createDoctor,
  getDoctorsByHospital
} from "../controllers/doctor.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const router = express.Router();

/* -------- CREATE DOCTOR (Admin / Hospital) -------- */
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin", "hospital"),
  createDoctor
);

/* -------- GET DOCTORS BY HOSPITAL -------- */
router.get(
  "/hospital/:hospitalId",
  getDoctorsByHospital
);

export default router;
