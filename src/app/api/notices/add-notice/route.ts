import Notice from "@/models/Notice";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { newNotice } = await req.json();
    const notice = new Notice(newNotice);
    await notice.save();
    return NextResponse.json(
      { message: "Notice added successfully", notice },
      { status: 201 }
    );
  } catch (error) {
    console.log("Error in adding notice", error);
    return NextResponse.json(
      { message: "Error in adding notice", error },
      { status: 500 }
    );
  }
}
