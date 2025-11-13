import mongoose, { Schema } from "mongoose";

const CoursesSchema = new Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  facultyId: { type: Schema.Types.ObjectId, ref: "Faculty" },
  credits: { type: Number, required: true },
});

const Courses =
  mongoose.models.Courses || mongoose.model("Courses", CoursesSchema);

export default Courses;
