import Faculty from "@/models/Faculty";
import HOD from "@/models/HOD";
import Student from "@/models/Student";
import { NextResponse } from "next/server";

interface DashboardData {
  totalStudents: number;
  totalDepartments: number;
  totalFaculties: number;
  totalRevenueGenerated: number;
  revenueOverTime: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }[];
  };
  studentsPerDepartment: {
    labels: string[];
    datasets: { label: string; data: number[]; backgroundColor: string }[];
  };
}

export async function GET() {
  try {
    const totalStudents = await Student.find();
    const totalStudentsCount = totalStudents.length;
    const totalDepartments = 6;
    const totalFaculties =
      (await Faculty.countDocuments()) + (await HOD.countDocuments());
    const totalRevenueGenerated = totalStudentsCount * 1000;

    const revenueOverTimeLabels = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const revenueOverTimeData = revenueOverTimeLabels.map(
      () => Math.floor(Math.random() * (20000 - 5000 + 1)) + 5000
    );
    const revenueOverTime = {
      labels: revenueOverTimeLabels,
      datasets: [
        {
          label: "Revenue",
          data: revenueOverTimeData,
          borderColor: "#4f46e5",
          backgroundColor: "rgba(79,70,229,0.3)",
        },
      ],
    };
    const studentsPerDepartmentLabels = [
      "Computer Engineering",
      "Information Technology",
      "Electronics and Telecommunication",
      "Mechanical Engineering",
      "Civil Engineering",
      "Electrical Engineering",
    ];
    const studentsPerDepartmentData = await Promise.all(
      studentsPerDepartmentLabels.map(async (department) => {
        const departmentCount = await Student.countDocuments({
          stream: department,
        });
        return departmentCount;
      })
    );
    const studentsPerDepartment = {
      labels: studentsPerDepartmentLabels,
      datasets: [
        {
          label: "Students",
          data: studentsPerDepartmentData,
          backgroundColor: "rgba(79,70,229,0.7)",
        },
      ],
    };
    const dashboardData: DashboardData = {
      totalStudents: totalStudentsCount,
      totalDepartments,
      totalFaculties,
      totalRevenueGenerated,
      revenueOverTime,
      studentsPerDepartment,
    };
    return NextResponse.json(dashboardData, { status: 200 });
  } catch (error) {
    console.log("Error fetching dashboard data:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
