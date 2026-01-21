import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    mobileNo: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 10,
      match: [/^[0-9]{10}$/, "Invalid mobile number format"],
      unique: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    // 🔐 ROLE (IMPORTANT)
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
