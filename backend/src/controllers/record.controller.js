import MedicalRecord from "../models/MedicalRecord.js";
import Appointment from "../models/Appointment.js";

/* =====================================================
   1️⃣ CREATE MEDICAL RECORD (Doctor after OPD)
   ===================================================== */
   
export const createMedicalRecord = async (req, res) => {
  try {
    const {
      appointmentId,
      diagnosis,
      notes,
      prescription,
      followUpDate
    } = req.body;

    if (!appointmentId || !diagnosis) {
      return res.status(400).json({
        message: "appointmentId and diagnosis are required"
      });
    }

    // 🔹 Check appointment exists
    const appointment = await Appointment.findById(appointmentId)
      .populate("doctorId")
      .populate("hospitalId");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // 🔹 Create medical record
    const record = await MedicalRecord.create({
      userId: appointment.userId,
      appointmentId: appointment._id,
      appointmentRef: appointment._id.toString().slice(-6),

      hospital: {
        hospitalId: appointment.hospitalId._id,
        hospitalName: appointment.hospitalId.name,
        department: appointment.doctorId.department
      },

      doctor: {
        doctorId: appointment.doctorId._id,
        doctorName: appointment.doctorId.name,
        qualification: appointment.doctorId.qualification
      },

      visitDate: new Date(),
      diagnosis,
      notes,
      prescription,
      followUpDate
    });

    res.status(201).json({
      success: true,
      message: "Medical record created successfully",
      record
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =====================================================
   2️⃣ GET LOGGED-IN USER'S MEDICAL RECORDS
   ===================================================== */
export const getMyMedicalRecords = async (req, res) => {
  try {
    const records = await MedicalRecord.find({
      userId: req.user.id
    }).sort({ visitDate: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      records
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
