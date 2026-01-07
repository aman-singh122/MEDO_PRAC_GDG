import express from "express";
import { register, login, logout ,deleteProfile} from "../controllers/auth.controller.js";
import validateRegister from "../middlewares/validate.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

/* REGISTER */
router.post("/register", validateRegister, register);

/* LOGIN */
router.post("/login", login);

/* LOGOUT */
router.post("/logout", authMiddleware, logout);

router.post("/delete" ,authMiddleware,deleteProfile )

export default router;
