import mongoose, { Schema } from "mongoose";

const HODSchema = new Schema(
  {
    role: {
      type: String,
      default: "hod",
    },
    hodId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    profileImage: {
      type: String,
      required: false,
    },
    department: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
      required: true,
      default: "Head of Department & Associate Professor",
    },
    qualification: {
      type: [String],
      required: true,
    },
    experience: {
      type: String,
      required: true,
    },
    areaOfExpertise: {
      type: [String],
      required: true,
    },
    blog: {
      type: String,
      required: false,
    },
    subjectsTaught: {
      type: [String],
      required: true,
    },
    assignedClasses: {
      type: [String],
      required: true,
    },
    dateOfJoining: {
      type: Date,
      required: true,
      default: Date.now,
    },
    address: {
      street: { type: String, required: false },
      village: { type: String, required: false },
      taluka: { type: String, required: false },
      district: { type: String, required: false },
      state: { type: String, required: false },
      country: { type: String, required: false },
      pincode: { type: String, required: false },
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const HOD = mongoose.models.HOD || mongoose.model("HOD", HODSchema);
export default HOD;
