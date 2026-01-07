import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    /* ---------------- BASIC INFO ---------------- */
    name: {
      type: String,
      required: true,
      trim: true
    },

    qualification: {
      type: String,
      required: true
    },

    specialization: {
      type: String
    },

    registrationNumber: {
      type: String
    },

    /* ---------------- HOSPITAL MAPPING ---------------- */
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true
    },

    /* ---------------- DEPARTMENTS ---------------- */
    departments: [
      {
        type: String,
        required: true
      }
    ],

    /* ---------------- OPD SCHEDULE ---------------- */
    opdSchedule: {
      days: [
        {
          type: String,
          enum: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
        }
      ],
      shift: {
        type: String,
        enum: ["morning", "evening"],
        required: true
      },
      startTime: {
        type: String,
        required: true
      },
      endTime: {
        type: String,
        required: true
      },
      slotDuration: {
        type: Number,
        default: 10
      }
    },

    /* ---------------- FEES ---------------- */
    consultationFee: {
      type: Number,
      default: 0
    },

    /* ---------------- STATUS ---------------- */
    status: {
      type: String,
      enum: ["active", "on-leave", "inactive"],
      default: "active"
    },

    /* ---------------- EXPERIENCE ---------------- */
    experienceYears: {
      type: Number
    },

    /* ---------------- META ---------------- */
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Doctor", doctorSchema);
