import dbConfig from "@/config/db.config";
import Student from "@/models/Student";
import { NextRequest, NextResponse } from "next/server";

dbConfig();

export async function POST(req: NextRequest) {
  try {
    const { studentId, amount, method } = await req.json();
    const student = await Student.findById(studentId);
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    if (amount <= 0 || amount > student.feeDetails.outstandingFee) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }
    student.feeDetails.outstandingFee -= amount;
    const transaction = {
      date: new Date(),
      paidAmount: amount,
      transactionType: method,
    };
    student.feeDetails.transactions.push(transaction);
    await student.save();
    return NextResponse.json(
      { message: "Payment successful", transaction },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in /api/fees/pay", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
