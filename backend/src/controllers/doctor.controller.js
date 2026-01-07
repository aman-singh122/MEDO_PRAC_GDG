import Doctor from "../models/Doctor.js";
import Hospital from "../models/Hospital.js";

/* =====================================================
   CREATE DOCTOR (Admin / Hospital)
   ===================================================== */
export const createDoctor = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const {
      name,
      qualification,
      specialization,
      registrationNumber,
      hospitalId,
      departments,
      opdSchedule,
      consultationFee,
      experienceYears
    } = req.body;

    /* -------- VALIDATION -------- */
    if (
      !name ||
      !qualification ||
      !hospitalId ||
      !departments ||
      departments.length === 0 ||
      !opdSchedule ||
      !opdSchedule.shift ||
      !opdSchedule.startTime ||
      !opdSchedule.endTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing"
      });
    }

    /* -------- CHECK HOSPITAL EXISTS -------- */
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: "Hospital not found"
      });
    }

    /* -------- CREATE DOCTOR -------- */
    const doctor = await Doctor.create({
      name,
      qualification,
      specialization,
      registrationNumber,
      hospitalId,
      departments,
      opdSchedule,
      consultationFee,
      experienceYears,
      createdBy: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: "Doctor created successfully",
      doctor
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =====================================================
   GET DOCTORS BY HOSPITAL
   ===================================================== */
export const getDoctorsByHospital = async (req, res) => {
  try {
    const { hospitalId } = req.params;

    const doctors = await Doctor.find({ hospitalId })
      .populate("hospitalId", "name type")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: doctors.length,
      doctors
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =====================================================
   GET SINGLE DOCTOR
   ===================================================== */
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .populate("hospitalId", "name type");

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found"
      });
    }

    return res.status(200).json({
      success: true,
      doctor
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
