import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  name: String,
  year: String,
  branch: String,
  badgeNumber: String,   // unique
  hadEntry: { type: Boolean, default: false },
  hadLunch: { type: Boolean, default: false },
  hadRefreshment: { type: Boolean, default: false }
});

export default mongoose.model("Student", StudentSchema);
