import Faculty from "@/models/Faculty";
import Student from "@/models/Student";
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
    const students = await Student.find({
      stream: department,
    })
      .select("-password")
      .lean();
    const faculties = await Faculty.find({ department })
      .select("-password")
      .lean();
    return NextResponse.json({ students, faculties });
  } catch (error) {
    console.log("An Error Occurred while fetching departmental users", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
