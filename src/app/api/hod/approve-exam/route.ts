import Exam from "@/models/Exam";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json(
        { error: "Exam ID is required" },
        { status: 400 }
      );
    }
    const exam = await Exam.findById(id);
    if (!exam) {
      return NextResponse.json({ error: "Exam not found" }, { status: 404 });
    }
    exam.isApproved = true;
    await exam.save();
    return NextResponse.json(
      { message: "Exam approved successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error approving exam:", error);
    return NextResponse.json(
      { error: "Failed to approve exam" },
      { status: 500 }
    );
  }
}
