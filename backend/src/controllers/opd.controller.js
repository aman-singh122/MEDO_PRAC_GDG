import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Hospital from "../models/Hospital.js";
import redisClient from "../config/redis.js";

/* =========================================================
   1️⃣ GET AVAILABLE OPD SLOTS (BASIC VERSION)
   ========================================================= */
export const getAvailableSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.query;

    if (!doctorId || !date) {
      return res.status(400).json({ message: "doctorId and date are required" });
    }

    // 🔹 For hackathon demo: static slots
    // 🔹 Later: generate slots using doctor.opdSchedule
    const slots = [
      "10:00 - 10:10",
      "10:10 - 10:20",
      "10:20 - 10:30",
      "10:30 - 10:40",
      "10:40 - 10:50"
    ];

    res.status(200).json({
      success: true,
      doctorId,
      date,
      slots
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================================================
   2️⃣ BOOK OPD APPOINTMENT (CORE FEATURE 🔥)
   ========================================================= */
export const bookOpd = async (req, res) => {
  try {
    const {
      hospital,
      department,
      doctor,
      schedule,
      token,
      patient,
      fees,
      instructions,
      source
    } = req.body;

    if (!hospital || !doctor || !schedule || !patient || !fees) {
      return res.status(400).json({
        message: "Missing required booking details"
      });
    }

    // 🔎 Validate hospital & doctor existence
    const hospitalExists = await Hospital.findById(hospital.hospitalId);
    if (!hospitalExists)
      return res.status(404).json({ message: "Hospital not found" });

    const doctorExists = await Doctor.findById(doctor.doctorId);
    if (!doctorExists)
      return res.status(404).json({ message: "Doctor not found" });

    // 🔐 Generate OPD ID
    const appointmentId = "OPD" + Date.now();

    const appointment = await Appointment.create({
      appointmentId,

      hospital,
      department,
      doctor,
      schedule,
      token,

      patient: {
        ...patient,
        userId: req.user.id // 🔥 always from token
      },

      fees,
      instructions,
      source
    });

    res.status(201).json({
      success: true,
      message: "OPD booked successfully",
      data: appointment
    });

  } catch (error) {
    res.status(500).json({
      message: "Booking failed",
      error: error.message
    });
  }
};


/* =========================================================
   3️⃣ GET LOGGED-IN USER'S OPD APPOINTMENTS
   ========================================================= */
export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      userId: req.user.id
    })
      .populate("hospitalId", "name address")
      .populate("doctorId", "name department");

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
