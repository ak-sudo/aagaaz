import mongoose from "mongoose";

const volunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  year: { type: String },
  branch: { type: String },
  badgeNumber: { type: String, default: "Volunteer" },
  qrCodeId: { type: String, required: true, unique: true },

  hadEntry: { type: Boolean, default: false },
  hadLunch: { type: Boolean, default: false },
  hadRefreshment: { type: Boolean, default: false },

  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Volunteer", volunteerSchema);
