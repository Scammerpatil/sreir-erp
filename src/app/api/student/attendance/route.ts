import Attendance from "@/models/Attendance";
import Courses from "@/models/Courses";
import Student from "@/models/Student";
import { Attendance as AttendanceType, Course, Subject } from "@/types/User";
import { NextRequest, NextResponse } from "next/server";

interface Attendance {
  courseId: Course;
  attendance: {
    date: string;
    status: "present" | "absent";
  }[];
  percentage: number;
}

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const studentId = searchParams.get("id");
    if (!studentId) {
      return NextResponse.json(
        { error: "Student ID is required" },
        { status: 400 }
      );
    }
    const student = await Student.findById(studentId);
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    const semester = student.semesterDetails[student.currentSemester - 1];
    if (!semester) {
      return NextResponse.json(
        { error: "No subjects found for the current semester" },
        { status: 404 }
      );
    }
    const courses = await Courses.find({
      _id: { $in: semester.subjects.map((sub: Subject) => sub.courseId) },
    });
    const courseIds = courses.map((course) => course._id);
    if (courseIds.length === 0) {
      return NextResponse.json(
        { error: "No courses found for the student" },
        { status: 404 }
      );
    }
    const attendanceData = await Attendance.find({
      studentId,
      courseId: { $in: courseIds },
    });
    const attendanceGroupedByCourse = attendanceData.reduce(
      (acc: any, record: any) => {
        if (!acc[record.courseId]) {
          acc[record.courseId] = [];
        }
        acc[record.courseId].push(record);
        return acc;
      },
      {}
    );

    const attendanceResponse: Attendance[] = Object.keys(
      attendanceGroupedByCourse
    ).map((courseId) => {
      const courseAttendance = attendanceGroupedByCourse[courseId];

      const totalClasses = courseAttendance.length;
      const attendedClasses = courseAttendance.filter(
        (attendance: AttendanceType) => attendance.status === "present"
      ).length;
      const attendancePercentage =
        totalClasses === 0 ? 0 : (attendedClasses / totalClasses) * 100;

      const course = courses.find(
        (course) => course._id.toString() === courseId
      );

      return {
        courseId: course as Course,
        attendance: courseAttendance.map((attendance: AttendanceType) => ({
          date: attendance.date.toISOString(),
          status: attendance.status,
        })),
        percentage: attendancePercentage,
      };
    });

    return NextResponse.json(
      { attendance: attendanceResponse },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error fetching attendance:", error);
    return NextResponse.json(
      { error: "Failed to fetch attendance" },
      { status: 500 }
    );
  }
}
