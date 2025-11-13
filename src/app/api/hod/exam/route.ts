import Exam from "@/models/Exam";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Exam ID is required" }, { status: 400 });
  }
  try {
    const exam = await Exam.findById(id).populate("course").populate("faculty");
    return NextResponse.json({ exam }, { status: 200 });
  } catch (error) {
    console.log("Error fetching exam:", error);
    return NextResponse.json(
      { error: "Failed to fetch exam" },
      { status: 500 }
    );
  }
}
