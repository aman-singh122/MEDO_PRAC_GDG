import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

/* ================= ROUTES ================= */
import authRoutes from "./routes/auth.routes.js";
import hospitalRoutes from "./routes/hospital.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import opdRoutes from "./routes/opd.routes.js";
import recordRoutes from "./routes/record.routes.js";

/* ================= MIDDLEWARES ================= */
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

/* ================= GLOBAL MIDDLEWARES ================= */

// 🔥 CORS MUST BE FIRST
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true               // allow cookies / auth headers
  })
);

app.use(express.json());
app.use(cookieParser());

/* ================= HEALTH CHECK ================= */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* ================= API ROUTES ================= */

// AUTH
app.use("/api/auth", authRoutes);

// HOSPITAL
app.use("/api/hospital", hospitalRoutes);

// DOCTOR
app.use("/api/doctor", doctorRoutes);

// OPD
app.use("/api/opd", opdRoutes);

// MEDICAL RECORDS
app.use("/api/records", recordRoutes);

/* ================= ERROR HANDLER (LAST) ================= */
app.use(errorMiddleware);

export default app;
