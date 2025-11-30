import mongoose from "mongoose";

const registerModel = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /.+\@.+\..+/
    },
    password: { type: String, required: true },
    profilePic: { type: String },
    public_id: { type: String },
    fileName: { type: String },
  },
  { timestamps: true }
);

export const User = mongoose.model("user", registerModel);
