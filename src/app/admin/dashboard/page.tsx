"use client";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import {
  IconChalkboardTeacher,
  IconHeartbeat,
  IconIdBadge2,
} from "@tabler/icons-react";

import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import SectionTitle from "@/components/SectionTitle";
import Loading from "@/components/Loading";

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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    totalStudents: 0,
    totalDepartments: 0,
    totalFaculties: 0,
    totalRevenueGenerated: 0,
    revenueOverTime: {
      labels: [],
      datasets: [
        {
          label: "Revenue",
          data: [],
          borderColor: "#4f46e5",
          backgroundColor: "rgba(79,70,229,0.3)",
        },
      ],
    },
    studentsPerDepartment: {
      labels: [],
      datasets: [
        { label: "Students", data: [], backgroundColor: "rgba(79,70,229,0.7)" },
      ],
    },
  });

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/dashboard");
      const data: DashboardData = await response.json();
      setDashboardData(data);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchDashboardData();
  }, []);
  if (loading) return <Loading />;
  return (
    <>
      <SectionTitle title={`Welcome, ${user?.name}!`} />
      <div className="w-full items-center justify-center flex px-8 lg:px-20">
        <div className="stats shadow stats-vertical lg:stats-horizontal w-full bg-base-200">
          <div className="stat">
            <div className="stat-figure text-primary">
              <IconIdBadge2 size={32} />
            </div>
            <div className="stat-title">Total Students</div>
            <div className="stat-value text-primary">
              {dashboardData.totalStudents}
            </div>
          </div>

          <div className="stat">
            <div className="stat-figure text-secondary">
              <IconChalkboardTeacher size={32} />
            </div>
            <div className="stat-title">Total Faculties</div>
            <div className="stat-value text-secondary">
              {dashboardData.totalFaculties}
            </div>
          </div>

          <div className="stat">
            <div className="stat-figure text-accent">
              <IconHeartbeat size={32} />
            </div>
            <div className="stat-title">Total Departments</div>
            <div className="stat-value text-accent">
              {dashboardData.totalDepartments}
            </div>
          </div>

          <div className="stat">
            <div className="stat-figure text-secondary">
              <div className="avatar avatar-online">
                <div className="w-16 rounded-full">
                  <img src={user?.profileImage} />
                </div>
              </div>
            </div>
            <div className="stat-value">
              {dashboardData.totalRevenueGenerated} ₹
            </div>
            <div className="stat-title">Total Revenue Generated</div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-8 lg:px-20 my-6">
        <div className="bg-base-200 p-4 rounded-xl shadow">
          <h3 className="text-lg font-bold mb-4">Revenue Over Time</h3>
          <Line data={dashboardData.revenueOverTime} />
        </div>

        <div className="bg-base-200 p-4 rounded-xl shadow">
          <h3 className="text-lg font-bold mb-4">Students per Department</h3>
          <Bar data={dashboardData.studentsPerDepartment} />
        </div>
      </div>
    </>
  );
}
