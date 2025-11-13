import { Course } from "@/types/User";
import Student from "@/models/Student";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const {
      studentId,
      subjectName,
      semesterNumber,
      internalMarks,
      externalMarks,
    } = await req.json();
    if (
      !studentId ||
      !subjectName ||
      semesterNumber === null ||
      internalMarks === undefined ||
      externalMarks === undefined
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    const student = await Student.findById(studentId).populate(
      "semesterDetails.subjects.courseId"
    );
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    const semesterDetails = student.semesterDetails[semesterNumber - 1];
    if (!semesterDetails) {
      return NextResponse.json(
        { error: "Semester details not found" },
        { status: 404 }
      );
    }
    let marksUpdated = false;
    for (const subject of semesterDetails.subjects) {
      if (subject.courseId.name === subjectName) {
        subject.internalMarks = internalMarks;
        subject.externalMarks = externalMarks;
        subject.totalMarks = internalMarks + externalMarks;
        marksUpdated = true;
        break;
      }
    }

    if (!marksUpdated) {
      return NextResponse.json(
        { error: "Course not found in student's semester details" },
        { status: 404 }
      );
    }
    await student.save();
    return NextResponse.json(
      { message: "Marks saved successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error saving marks:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
