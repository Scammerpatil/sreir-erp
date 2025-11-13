import dbConfig from "@/config/db.config";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Courses from "@/models/Courses";
import Student from "@/models/Student";
import Semester from "@/models/Semester";
import Faculty from "@/models/Faculty";
import Exam from "@/models/Exam";

dbConfig();
export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decodedId = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: string;
    };
    const facultyId = decodedId.id;

    const faculty = await Faculty.findById(facultyId);
    if (!faculty) {
      return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
    }

    const assignedCourses = await Courses.find({ facultyId });

    const assignedSubjectNames = assignedCourses.map((course) => course.name);

    const semesters = await Semester.find({
      department: faculty.department,
      "subjects.name": { $in: assignedSubjectNames },
    }).lean();

    const semesterNumbers = semesters.map((sem) => sem.semesterNumber);

    const currentYears = semesterNumbers.map((num) =>
      num % 2 === 0 ? num / 2 : (num + 1) / 2
    );

    const uniqueYears = [...new Set(currentYears)];

    const totalStudents = await Student.countDocuments({
      stream: faculty.department,
      currentYear: { $in: uniqueYears },
    });

    const pendingEvaluations = await Exam.countDocuments({
      facultyId,
      isApproved: false,
    });

    return NextResponse.json(
      {
        assignedClasses: assignedCourses.length,
        totalStudents,
        pendingEvaluations,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error fetching faculty stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
