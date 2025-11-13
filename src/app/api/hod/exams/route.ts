import Courses from "@/models/Courses";
import Exam from "@/models/Exam";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const department = searchParams.get("department");
    if (!department) {
      return NextResponse.json(
        { error: "Department is required" },
        { status: 400 }
      );
    }
    Courses;
    const exams = await Exam.find({ department })
      .populate("course")
      .populate("faculty");
    return NextResponse.json({ exams }, { status: 200 });
  } catch (error) {
    console.log("Error fetching exams:", error);
    return NextResponse.json(
      { error: "Failed to fetch exams" },
      { status: 500 }
    );
  }
}
