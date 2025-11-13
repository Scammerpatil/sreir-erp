import mongoose, { Schema } from "mongoose";

const ExamSchema = new Schema(
  {
    title: { type: String, required: true },
    department: { type: String, required: true },
    semester: { type: String, required: true },
    course: { type: Schema.Types.ObjectId, ref: "Courses", required: true },
    questions: [
      {
        question: { type: String, required: true },
        marks: { type: Number, required: true },
      },
    ],
    date: { type: Date, required: true },
    faculty: { type: Schema.Types.ObjectId, ref: "Faculty", required: true },
    isApproved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Exam = mongoose.models.Exam || mongoose.model("Exam", ExamSchema);
export default Exam;
