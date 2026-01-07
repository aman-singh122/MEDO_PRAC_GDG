// src/models/Hospital.js
import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema(
  {
   
    /* -------------------- BASIC INFO -------------------- */
    name: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: ["govt", "private"],
      required: true
    },

    registrationNumber: {
      type: String // Govt reg / private license number
    },

    /* -------------------- CONTACT INFO -------------------- */
    email: {
      type: String,
      required: true,
      unique: true
    },

    phone: {
      type: String,
      required: true
    },

   
    /* -------------------- LOCATION -------------------- */
    address: {
      line1: String,
      city: {
        type: String,
        required: true
      },
      district: {
        type: String,
        required: true
      },
      state: {
        type: String,
        default: "Jharkhand"
      },
      pincode: String
    },

    /* -------------------- DEPARTMENTS -------------------- */
    departments: [
      {
        type: String // Medicine, Surgery, ENT, etc.
      }
    ],

    /* -------------------- OPD INFO -------------------- */
    opd: {
      isAvailable: {
        type: Boolean,
        default: true
      },

      timings: {
        morning: {
          start: String, // 09:00
          end: String // 13:00
        },
        evening: {
          start: String, // 16:00
          end: String // 18:00
        }
      },

      maxTokensPerDay: {
        type: Number,
        default: 100
      }
    },

    /* -------------------- STATUS -------------------- */
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    },

    /* -------------------- META -------------------- */
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User" // hospital admin
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Hospital", hospitalSchema);
