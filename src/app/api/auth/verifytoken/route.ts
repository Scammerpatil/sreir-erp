import dbConfig from "@/config/db.config";
import Faculty from "@/models/Faculty";
import HOD from "@/models/HOD";
import Student from "@/models/Student";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

dbConfig();

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) {
    return NextResponse.json({ error: "No token found" });
  }
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: string;
      email: string;
      role: string;
    };
    if (!data) {
      return NextResponse.json({ error: "Invalid token" });
    }
    switch (data.role) {
      case "admin":
        return NextResponse.json({ user: data, status: 200 });
      case "hod":
        const hod = await HOD.findById(data.id).select("-password");
        if (!hod) {
          return NextResponse.json({ error: "HOD not found" });
        }
        return NextResponse.json({ user: hod, status: 200 });
      case "faculty":
        const faculty = await Faculty.findById(data.id).select("-password");
        if (!faculty) {
          return NextResponse.json({
            error: "Faculty not found",
          });
        }
        return NextResponse.json({ user: faculty, status: 200 });
      case "student":
        const student = await Student.findById(data.id)
          .select("-password")
          .populate("semesterDetails.subjects.courseId");
        if (!student) {
          return NextResponse.json({
            error: "Student not found",
          });
        }
        return NextResponse.json({ user: student, status: 200 });
      case "parent":
        console.log(data.email);
        const parent = await Student.findOne({ email: data.email }).select(
          "-password"
        );
        if (!parent) {
          return NextResponse.json({
            error: "Parent not found",
          });
        }
        return NextResponse.json({ user: parent, status: 200 });
    }
  } catch (err) {
    console.log(err);
    return NextResponse.json({ err }, { status: 401 });
  }
}
