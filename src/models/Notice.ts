import mongoose, { Schema } from "mongoose";

const NoticeSchema = new Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    date: { type: Date, default: Date.now },
    author: { type: String, required: true },
    image: { type: String, required: false },
    tags: [{ type: String, required: false }],
  },
  { timestamps: true }
);

const Notice = mongoose.models.Notice || mongoose.model("Notice", NoticeSchema);

export default Notice;
