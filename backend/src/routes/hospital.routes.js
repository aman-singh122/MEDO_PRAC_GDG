import express from "express";
import {
  createHospital,
  getAllHospitals,
  getHospitalById
} from "../controllers/hospital.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const router = express.Router();

/* CREATE HOSPITAL */
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  createHospital
);


/* GET ALL HOSPITALS */
router.get("/", getAllHospitals);



/* GET SINGLE HOSPITAL */
router.get("/:id", getHospitalById);

export default router;
