import mongoose, { Schema } from "mongoose";

const QuestionSchema = new Schema({
  question: { type: String, required: true },
  answers: [{ type: String, required: true }],
});

const Question =
  mongoose.models.Question || mongoose.model("Question", QuestionSchema);
export default Question;
