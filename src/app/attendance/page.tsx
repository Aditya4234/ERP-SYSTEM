"use client";

import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { mockStudents, mockAttendance } from "@/lib/data";
import { AttendanceRecord } from "@/lib/types";
import { Calendar, Check, X, Clock, UserCheck, UserX, Download } from "lucide-react";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance);
  const [selectedDate, setSelectedDate] = useState("2026-04-06");
  const [showAll, setShowAll] = useState(false);

  const filteredAttendance = attendance.filter((a) => a.date === selectedDate);

  const stats = {
    present: filteredAttendance.filter((a) => a.status === "present").length,
    absent: filteredAttendance.filter((a) => a.status === "absent").length,
    late: filteredAttendance.filter((a) => a.status === "late").length,
  };

  const handleStatusChange = (studentId: string, status: "present" | "absent" | "late") => {
    const existingIndex = attendance.findIndex((a) => a.studentId === studentId && a.date === selectedDate);
    const student = mockStudents.find((s) => s.id === studentId);

    if (existingIndex >= 0) {
      const updated = [...attendance];
      updated[existingIndex] = { ...updated[existingIndex], status };
      setAttendance(updated);
    } else if (student) {
      setAttendance([
        ...attendance,
        {
          id: String(Date.now()),
          studentId,
          studentName: student.name,
          date: selectedDate,
          status,
        },
      ]);
    }
  };

  const markAllPresent = () => {
    mockStudents.forEach((student) => {
      handleStatusChange(student.id, "present");
    });
  };

  const exportAttendance = () => {
    const dataToExport = showAll ? mockStudents : mockStudents.slice(0, 5);
    
    const csvContent = [
      ["Name", "Roll No", "Course", "Status", "Date"].join(","),
      ...dataToExport.map((student) => {
        const record = filteredAttendance.find((a) => a.studentId === student.id);
        const status = record?.status || "Not Marked";
        return [
          `"${student.name}"`,
          student.rollNo,
          `"${student.course || ""}"`,
          status.charAt(0).toUpperCase() + status.slice(1),
          selectedDate,
        ].join(",");
      }),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `attendance_${selectedDate}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppLayout>
      <div className="mb-4 md:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Attendance</h1>
          <p className="text-slate-500 text-sm md:text-base">Mark and manage student attendance</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 bg-white px-3 md:px-4 py-2 rounded-lg border border-slate-200">
            <Calendar className="w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="text-sm text-slate-700 focus:outline-none"
            />
          </div>
          <button
            onClick={exportAttendance}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 mb-3 md:mb-6">
        <div className="bg-white rounded-lg md:rounded-xl p-3 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <UserCheck className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-lg md:text-2xl font-bold text-slate-900">{mockStudents.length}</p>
              <p className="text-xs text-slate-500">Total</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg md:rounded-xl p-3 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <Check className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-lg md:text-2xl font-bold text-slate-900">{stats.present}</p>
              <p className="text-xs text-slate-500">Present</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg md:rounded-xl p-3 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <p className="text-lg md:text-2xl font-bold text-slate-900">{stats.late}</p>
              <p className="text-xs text-slate-500">Late</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg md:rounded-xl p-3 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <UserX className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <p className="text-lg md:text-2xl font-bold text-slate-900">{stats.absent}</p>
              <p className="text-xs text-slate-500">Absent</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100">
        <div className="px-4 md:px-5 py-3 md:py-4 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <h2 className="font-semibold text-slate-900 text-sm md:text-base">
            Attendance for {new Date(selectedDate).toLocaleDateString("en-IN", {
              weekday: "long",
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </h2>
          <button
            onClick={markAllPresent}
            className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
          >
            Mark All Present
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-3 md:px-5 py-2 md:py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Student</th>
                <th className="px-3 md:px-5 py-2 md:py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider hidden sm:table-cell">Roll No</th>
                <th className="px-3 md:px-5 py-2 md:py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider hidden md:table-cell">Course</th>
                <th className="px-3 md:px-5 py-2 md:py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                <th className="px-3 md:px-5 py-2 md:py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(showAll ? mockStudents : mockStudents.slice(0, 5)).map((student) => {
                const record = filteredAttendance.find((a) => a.studentId === student.id);
                const status = record?.status;

                return (
                  <tr key={student.id} className="hover:bg-slate-50">
                    <td className="px-3 md:px-5 py-2 md:py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-medium text-slate-600">
                            {student.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <p className="font-medium text-slate-900 text-sm truncate">{student.name}</p>
                      </div>
                    </td>
                    <td className="px-3 md:px-5 py-2 md:py-3 text-sm text-slate-600 hidden sm:table-cell">{student.rollNo}</td>
                    <td className="px-3 md:px-5 py-2 md:py-3 text-sm text-slate-600 hidden md:table-cell">{student.course}</td>
                    <td className="px-3 md:px-5 py-2 md:py-3 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 md:px-2 py-0.5 rounded-full text-xs font-medium ${
                          status === "present"
                            ? "bg-emerald-100 text-emerald-700"
                            : status === "absent"
                            ? "bg-red-100 text-red-700"
                            : status === "late"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {status === "present" && <Check className="w-2.5 h-2.5" />}
                        {status === "absent" && <X className="w-2.5 h-2.5" />}
                        {status === "late" && <Clock className="w-2.5 h-2.5" />}
                        <span className="hidden xs:inline">{status ? status.charAt(0).toUpperCase() + status.slice(1) : "Not Marked"}</span>
                      </span>
                    </td>
                    <td className="px-3 md:px-5 py-2 md:py-3">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => handleStatusChange(student.id, "present")}
                          className={`p-1 md:p-1.5 rounded-lg transition ${
                            status === "present"
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-100 text-slate-500 hover:bg-emerald-100 hover:text-emerald-600"
                          }`}
                          aria-label="Mark present"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleStatusChange(student.id, "late")}
                          className={`p-1 md:p-1.5 rounded-lg transition ${
                            status === "late"
                              ? "bg-amber-500 text-white"
                              : "bg-slate-100 text-slate-500 hover:bg-amber-100 hover:text-amber-600"
                          }`}
                          aria-label="Mark late"
                        >
                          <Clock className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleStatusChange(student.id, "absent")}
                          className={`p-1 md:p-1.5 rounded-lg transition ${
                            status === "absent"
                              ? "bg-red-500 text-white"
                              : "bg-slate-100 text-slate-500 hover:bg-red-100 hover:text-red-600"
                          }`}
                          aria-label="Mark absent"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {mockStudents.length > 5 && (
          <div className="px-4 md:px-5 py-3 md:py-4 border-t border-slate-100 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
            >
              {showAll ? "Show Less" : `Show All ${mockStudents.length} Students`}
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}