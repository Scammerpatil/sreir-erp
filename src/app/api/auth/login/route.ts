import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Student from "@/models/Student";
import Faculty from "@/models/Faculty";
import bcrypt from "bcryptjs";
import HOD from "@/models/HOD";
import dbConfig from "@/config/db.config";

dbConfig();

const createTokenAndResponse = (data: object, route: string) => {
  const token = jwt.sign(data, process.env.JWT_SECRET!, { expiresIn: "7d" });
  const response = NextResponse.json({
    message: "Login successful",
    route,
    token,
  });
  response.cookies.set("token", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "strict",
  });
  return response;
};

const validatePassword = (password: string, hashedPassword: string) => {
  return bcrypt.compareSync(password, hashedPassword);
};

export async function POST(req: NextRequest) {
  try {
    const { emailOrReg, password, role } = await req.json();
    let user = null;
    let route = "";
    let roleAssigned = "";

    switch (role) {
      case "admin":
        if (
          emailOrReg !== process.env.ADMIN_EMAIL ||
          password !== process.env.ADMIN_PASSWORD
        ) {
          return NextResponse.json(
            { message: "Invalid credentials" },
            { status: 401 }
          );
        }
        user = {
          id: "admin_id",
          name: "SCOEM Admin",
          email: process.env.ADMIN_EMAIL,
          role: "admin",
          profileImage:
            "https://img.freepik.com/free-vector/illustration-businessman_53876-5856.jpg",
        };
        route = "/admin/dashboard";
        roleAssigned = "admin";
        break;
      case "hod":
        user = await HOD.findOne({
          $or: [{ email: emailOrReg }, { hodId: emailOrReg }],
          role: "hod",
        });
        route = "/hod/dashboard";
        roleAssigned = "hod";
        break;

      case "faculty":
        user = await Faculty.findOne({
          $or: [{ email: emailOrReg }, { facultyId: emailOrReg }],
        });
        route = "/faculty/dashboard";
        roleAssigned = "faculty";
        break;

      case "student":
        user = await Student.findOne({
          $or: [{ email: emailOrReg }, { registrationNumber: emailOrReg }],
        });
        route = "/student/dashboard";
        roleAssigned = "student";
        break;
      default:
        return NextResponse.json({ message: "Invalid role" }, { status: 400 });
    }

    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    if (role !== "admin") {
      const isPasswordValid = validatePassword(password, user.password);
      if (!isPasswordValid) {
        return NextResponse.json(
          { message: "Invalid credentials" },
          { status: 401 }
        );
      }
    }

    const data = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: roleAssigned,
      profileImage: user.profileImage,
      registrationNumber: user.registrationNumber || user.facultyId,
    };

    return createTokenAndResponse(data, route);
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
