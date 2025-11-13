import Courses from "@/models/Courses";
import Faculty from "@/models/Faculty";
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
    const courses = await Courses.find({ department }).populate("facultyId");
    const faculties = await Faculty.find({ department });
    return NextResponse.json({ courses, faculties });
  } catch (error) {
    console.error("Error in GET /api/hod/faculty-allocation/get-data:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
