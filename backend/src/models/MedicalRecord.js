// src/models/MedicalRecord.js
import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema(
  {
    /* -------------------- PATIENT -------------------- */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    /* -------------------- APPOINTMENT LINK -------------------- */
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment"
    },

    appointmentRef: {
      type: String // OPD00778846 (human readable)
    },

    /* -------------------- HOSPITAL SNAPSHOT -------------------- */
    hospital: {
      hospitalId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital"
      },
      hospitalName: String,
      department: String
    },

    /* -------------------- DOCTOR SNAPSHOT -------------------- */
    doctor: {
      doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor"
      },
      doctorName: String,
      qualification: String
    },

    /* -------------------- VISIT DETAILS -------------------- */
    visitDate: {
      type: Date,
      required: true
    },

    chiefComplaint: {
      type: String // "stomach pain since 3 days"
    },

    diagnosis: {
      type: String // "Gastritis"
    },

    notes: {
      type: String // Doctor remarks
    },

    /* -------------------- PRESCRIPTION -------------------- */
    prescription: [
      {
        medicineName: String,
        dosage: String, // 1-0-1
        duration: String, // 5 days
        instructions: String // after food
      }
    ],

    /* -------------------- REPORTS -------------------- */
    reports: [
      {
        reportType: String, // Blood Test, X-Ray
        fileUrl: String, // stored in cloud
        uploadedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],

    /* -------------------- FOLLOW UP -------------------- */
    followUpDate: {
      type: Date
    },

    /* -------------------- META -------------------- */
    recordSource: {
      type: String,
      enum: ["opd", "emergency", "upload"],
      default: "opd"
    },

    isVerified: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("MedicalRecord", medicalRecordSchema);
