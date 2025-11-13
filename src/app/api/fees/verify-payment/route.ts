import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import dbConfig from "@/config/db.config";
import Student from "@/models/Student";

dbConfig();

export async function POST(req: NextRequest) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      userId,
      paidAmount,
      transactionType = "credit",
    } = await req.json();

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !userId ||
      !paidAmount
    ) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Payment verification failed" },
        { status: 400 }
      );
    }
    const updatedStudent = await Student.findByIdAndUpdate(
      userId,
      {
        $push: {
          "feeDetails.transactions": {
            transactionDate: new Date(),
            paidAmount,
            transactionType,
          },
        },
        $inc: { "feeDetails.outstandingFee": -paidAmount },
      },
      { new: true }
    );

    if (!updatedStudent) {
      return NextResponse.json(
        { success: false, message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified and updated successfully",
      student: updatedStudent,
    });
  } catch (error) {
    console.error("Error verifying Razorpay payment:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
