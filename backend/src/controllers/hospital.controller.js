import Hospital from "../models/Hospital.js";

/* ---------------- CREATE HOSPITAL ---------------- */
export const createHospital = async (req, res) => {
  try {
    const {
      name,
      type,
      email,
      phone,
      address,
      departments,
      opd
    } = req.body;

    if (!name || !type || !email || !phone) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const hospital = await Hospital.create({
      name,
      type,
      email,
      phone,
      address,
      departments,
      opd,
      createdBy: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Hospital created successfully",
      hospital
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ---------------- GET ALL HOSPITALS ---------------- */
export const getAllHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find();

    res.status(200).json({
      success: true,
      hospitals
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ---------------- GET HOSPITAL BY ID ---------------- */
export const getHospitalById = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id);

    if (!hospital) {
      return res.status(404).json({ message: "Hospital not found" });
    }

    res.status(200).json({
      success: true,
      hospital
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
