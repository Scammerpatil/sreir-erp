import Exam from "@/models/Exam";
import Faculty from "@/models/Faculty";
import Student from "@/models/Student";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const dept = searchParams.get("dept");
    const facultyCount = await Faculty.countDocuments({ department: dept });
    const studentCount = await Student.countDocuments({
      stream: dept,
    });
    const pendingApprovals = await Exam.countDocuments({
      department: dept,
      isApproved: false,
    });

    return NextResponse.json({
      facultyCount,
      studentCount,
      pendingApprovals,
    });
  } catch (error) {
    console.log("Error in HOD dashboard route:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
