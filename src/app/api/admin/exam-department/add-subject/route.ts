import dbConfig from "@/config/db.config";
import Courses from "@/models/Courses";
import Semester from "@/models/Semester";
import Student from "@/models/Student";
import { NextRequest, NextResponse } from "next/server";

dbConfig();

export async function POST(req: NextRequest) {
  try {
    const { subject } = await req.json();
    const semester = await Semester.findOne({
      department: subject.department,
      semesterNumber: subject.semesterNumber,
    });
    if (!semester) {
      return NextResponse.json(
        { error: "Semester not found" },
        { status: 404 }
      );
    }
    // await semester.save();
    const newCourse = new Courses({
      name: subject.name,
      code: subject.code,
      credits: subject.credits,
      department: subject.department,
      startDate: new Date(),
      endDate: new Date(new Date().setMonth(new Date().getMonth() + 6)),
    });
    await newCourse.save();
    semester.subjects.push({
      courseId: newCourse._id,
      internalMarks: subject.internalMarks || 0,
      externalMarks: subject.externalMarks || 0,
      totalMarks:
        parseInt(subject.internalMarks) + parseInt(subject.externalMarks) || 0,
    });
    await semester.save();
    const students = await Student.find({
      stream: subject.department,
      currentSemester: subject.semesterNumber,
    });
    for (const student of students) {
      student.semesterDetails[subject.semesterNumber - 1].subjects.push({
        courseId: newCourse._id,
        internalMarks: 0,
        externalMarks: 0,
        totalMarks: 0,
      });
      await student.save();
    }
    return NextResponse.json(
      { message: "Subject added successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.log("An Error Occurred while adding subject", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
