"use client";
import { useEffect, useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import axios from "axios";
import toast from "react-hot-toast";
import { Semester } from "@/types/User";

export default function ExamDepartmentPage() {
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [form, setForm] = useState({
    department: "",
    semesterNumber: "",
    name: "",
    code: "",
    credits: "",
    internalMarks: "",
    externalMarks: "",
  });

  const fetchSemesters = async () => {
    const res = await axios.get(
      "/api/admin/exam-department/initialize-semesters"
    );
    setSemesters(res.data.semesters);
  };

  useEffect(() => {
    fetchSemesters();
  }, []);

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = axios.post("/api/admin/exam-department/add-subject", {
      subject: form,
    });
    toast.promise(res, {
      loading: "Adding Subject...",
      success: () => {
        fetchSemesters();
        setForm({
          department: "",
          semesterNumber: "",
          name: "",
          code: "",
          credits: "",
          internalMarks: "",
          externalMarks: "",
        });
        return "Subject Added Successfully";
      },
      error: "Error Adding Subject",
    });
  };

  // Group by department for clean display
  const grouped = semesters.reduce((acc: any, s: any) => {
    acc[s.department] = acc[s.department] || [];
    acc[s.department].push(s);
    return acc;
  }, {});

  return (
    <>
      <SectionTitle title="Manage Subjects of All Departments" />
      <div className="px-10">
        {/* Add Subject Form */}

        <form
          className="bg-base-200 p-4 rounded mb-6"
          onSubmit={handleAddSubject}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <select
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="input w-full"
            >
              <option value="">Select Department</option>
              {[
                "Computer Engineering",
                "Information Technology",
                "Electronics and Telecommunication",
                "Mechanical Engineering",
                "Civil Engineering",
                "Electrical Engineering",
              ].map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>
            <select
              value={form.semesterNumber}
              onChange={(e) =>
                setForm({ ...form, semesterNumber: e.target.value })
              }
              className="input w-full"
              required
            >
              <option value="">Select Semester</option>
              {Array.from({ length: 8 }, (_, i) => i + 1).map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <input
              type="text"
              placeholder="Subject Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value
                    .split(" ")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" "),
                })
              }
              className="input w-full"
              required
            />
            <input
              type="text"
              placeholder="Subject Code"
              value={form.code}
              onChange={(e) =>
                setForm({ ...form, code: e.target.value.toUpperCase() })
              }
              className="input w-full"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Credits"
                value={form.credits}
                onChange={(e) => setForm({ ...form, credits: e.target.value })}
                className="input w-full"
                required
              />
              <button type="submit" className="btn btn-primary w-full">
                + Add Subject
              </button>
            </div>
          </div>
        </form>

        {/* Display Semesters using DaisyUI Accordions */}
        <div className="space-y-4">
          {Object.keys(grouped).map((dept) => (
            <div key={dept} className="collapse collapse-arrow bg-base-200">
              <input type="checkbox" />
              <div className="collapse-title text-lg font-bold">{dept}</div>
              <div className="collapse-content space-y-4">
                {grouped[dept].map((sem: any) => (
                  <div
                    key={sem._id}
                    className="collapse collapse-arrow bg-base-100"
                  >
                    <input type="checkbox" />
                    <div className="collapse-title font-semibold">
                      Semester {sem.semesterNumber}
                    </div>
                    <div className="collapse-content">
                      {sem.subjects.length ? (
                        <table className="w-full table table-zebra border border-base-content">
                          <thead className="bg-base-300">
                            <tr>
                              <th className="text-left">Subject Name</th>
                              <th className="text-left">Subject Code</th>
                              <th className="text-left">Credits</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sem.subjects.map(
                              (
                                sub: Semester["subjects"][number],
                                i: number
                              ) => (
                                <tr key={i}>
                                  <td className="font-medium">
                                    {sub.courseId.name}
                                  </td>
                                  <td className="text-sm text-base-content/70">
                                    {sub.courseId.code}
                                  </td>
                                  <td className="text-sm text-base-content/70">
                                    {sub.courseId.credits} Credits
                                  </td>
                                </tr>
                              )
                            )}
                          </tbody>
                        </table>
                      ) : (
                        <p className="text-sm text-base-content">
                          No subjects yet
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
