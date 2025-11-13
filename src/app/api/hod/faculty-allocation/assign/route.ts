import Courses from "@/models/Courses";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { courseId, facultyId } = await req.json();
    const course = await Courses.findById(courseId);
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }
    course.facultyId = facultyId;
    await course.save();
    return NextResponse.json(
      { message: "Faculty allocated successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log(
      "An error occurred in POST /api/hod/faculty-allocation/assign:",
      error
    );
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
