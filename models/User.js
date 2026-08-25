import mongoose from "mongoose";

const User = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      default: undefined,
      lowercase: true,
      trim: true,
      sparse: true,
    },
    name: {
      type: String,
      default: "",
      trim: true,
      maxLength: 50,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    otp: {
      code: { type: String },
      expiresAt: {
        type: Date,
      },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    purchasedClothes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Courses",
        default: [],
      },
    ],
    lastLoginAt: {
      type: Date,
    },
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true },
);

export default mongoose.models.user || mongoose.model("user", User);
