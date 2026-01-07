// src/models/Appointment.js
import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    /* -------------------- APPOINTMENT ID -------------------- */
    appointmentId: {
      type: String, // OPD00778846
      required: true,
      unique: true,
      index: true
    },
   
    /* -------------------- HOSPITAL DETAILS -------------------- */
    hospital: {
      hospitalId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital",
        required: true
      },
      hospitalName: {
        type: String, // RIMS Ranchi
        required: true
      },
      hospitalType: {
        type: String, // Govt / Private
        enum: ["govt", "private"],
        required: true
      }
    },

    /* -------------------- DEPARTMENT -------------------- */
    department: {
      type: String, // General Medicine
      required: true
    },

    /* -------------------- DOCTOR DETAILS -------------------- */
    doctor: {
      doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor"
      },
      doctorName: {
        type: String // Dr. Sunil Oraon
      },
      qualification: {
        type: String // MBBS, MD
      }
    },

    /* -------------------- SCHEDULE -------------------- */
    schedule: {
      date: {
        type: Date,
        required: true
      },
      timeSlot: {
        type: String, // 10:00 AM
        required: true
      },
      shift: {
        type: String,
        enum: ["morning", "evening"]
      }
    },

    /* -------------------- TOKEN / QUEUE -------------------- */
    token: {
      tokenNumber: {
        type: Number, // 46
        required: true
      },
      queuePosition: {
        type: Number
      }
    },

    /* -------------------- PATIENT SNAPSHOT -------------------- */
    patient: {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
      },
      name: {
        type: String, // Ramesh Verma
        required: true
      },
      age: {
        type: Number,
        required: true
      },
      gender: {
        type: String,
        enum: ["male", "female", "other"],
        required: true
      },
      phone: {
        type: String
      },
      abhaId: {
        type: String // 91-1234-5678-9012
      }
    },

    /* -------------------- FEES -------------------- */
    fees: {
      registrationFee: {
        type: Number,
        default: 0
      },
      consultationFee: {
        type: Number,
        default: 0
      },
      totalAmount: {
        type: Number,
        required: true
      }
    },

    /* -------------------- BOOKING META -------------------- */
    bookingType: {
      type: String,
      enum: ["online", "walk-in"],
      default: "online"
    },

    status: {
      type: String,
      enum: [
        "booked",
        "confirmed",
        "checked-in",
        "in-consultation",
        "completed",
        "cancelled",
        "no-show"
      ],
      default: "confirmed"
    },

    instructions: {
      type: String // arrive 15 min early
    },

    source: {
      type: String,
      enum: ["web", "mobile", "kiosk"],
      default: "web"
    }
  },
  {
    timestamps: true // bookedAt, updatedAt
  }
);

export default mongoose.model("Appointment", appointmentSchema);
