import Attendance from "@/models/Attendance";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { records } = await req.json();
    if (!records || !Array.isArray(records)) {
      return NextResponse.json(
        { error: "Invalid records format" },
        { status: 400 }
      );
    }
    await Attendance.insertMany(records);
    return NextResponse.json(
      { message: "Attendance records added successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error marking attendance:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
