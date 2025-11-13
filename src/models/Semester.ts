import mongoose, { Schema } from "mongoose";

const SubjectSchema = new Schema({
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Courses",
    required: true,
  },
  internalMarks: { type: Number, required: true },
  externalMarks: { type: Number, required: true },
  totalMarks: { type: Number, required: true },
});

const SemesterSchema = new Schema({
  semesterNumber: { type: Number, required: true },
  subjects: [SubjectSchema],
  department: {
    type: String,
    required: true,
  },
});

const Semester =
  mongoose.models.Semester || mongoose.model("Semester", SemesterSchema);
export default Semester;
