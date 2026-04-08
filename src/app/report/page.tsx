"use client";

import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { mockStudents, mockAttendance } from "@/lib/data";
import { FileText, Download, Calendar, Users, TrendingUp, Filter, Loader2 } from "lucide-react";

interface ReportSummary {
  studentId: string;
  name: string;
  rollNo: string;
  course: string;
  present: number;
  absent: number;
  late: number;
  totalDays: number;
  percentage: number;
}

interface ReportStats {
  totalStudents: number;
  totalRecords: number;
  overallAttendance: number;
  dateRange: {
    from: string;
    to: string;
  };
}

export default function ReportPage() {
  const [reportType, setReportType] = useState("attendance");
  const [dateFrom, setDateFrom] = useState("2026-03-01");
  const [dateTo, setDateTo] = useState("2026-04-06");
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState<ReportSummary[]>([]);
  const [stats, setStats] = useState<ReportStats>({
    totalStudents: mockStudents.length,
    totalRecords: mockAttendance.length,
    overallAttendance: 92,
    dateRange: { from: "2026-03-01", to: "2026-04-06" },
  });

  const defaultStats = {
    totalStudents: mockStudents.length,
    averageAttendance: 92,
    presentDays: 28,
    absentDays: 2,
    lateDays: 1,
  };

  const defaultStudentReports = mockStudents.slice(0, 5).map((student) => {
    const attendance = mockAttendance.filter((a) => a.studentId === student.id);
    const present = attendance.filter((a) => a.status === "present").length;
    const total = attendance.length;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    return {
      studentId: student.id,
      name: student.name,
      rollNo: student.rollNo,
      course: student.course,
      present,
      absent: total - present,
      late: 0,
      totalDays: total,
      percentage,
    };
  });

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/reports/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify({
          dateFrom,
          dateTo,
          reportType,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
        setReportData(data.summary);
      } else {
        setReportData(defaultStudentReports);
        setStats({
          totalStudents: mockStudents.length,
          totalRecords: mockAttendance.length,
          overallAttendance: 92,
          dateRange: { from: dateFrom, to: dateTo },
        });
      }
    } catch (error) {
      console.log("Using mock data for report");
      setReportData(defaultStudentReports);
      setStats({
        totalStudents: mockStudents.length,
        totalRecords: mockAttendance.length,
        overallAttendance: 92,
        dateRange: { from: dateFrom, to: dateTo },
      });
    }
    setLoading(false);
  };

  const handleDownload = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/reports/download`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify({
          dateFrom,
          dateTo,
          format: "csv",
        }),
      });

      if (response.ok) {
        const csvContent = await response.text();
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `attendance_report_${dateFrom}_${dateTo}.csv`);
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        downloadMockCSV();
      }
    } catch (error) {
      console.log("Downloading mock CSV");
      downloadMockCSV();
    }
    setLoading(false);
  };

  const downloadMockCSV = () => {
    const csvContent = [
      ["Name", "Roll No", "Course", "Present", "Total Days", "Percentage"].join(","),
      ...defaultStudentReports.map((s) =>
        [s.name, s.rollNo, s.course, s.present, s.totalDays, s.percentage + "%"].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `attendance_report_${dateFrom}_${dateTo}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const displayData = reportData.length > 0 ? reportData : defaultStudentReports;

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Generate Report</h1>
        <p className="text-slate-500">View and download student reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{stats.totalStudents}</p>
              <p className="text-xs text-slate-500">Total Students</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{stats.overallAttendance}%</p>
              <p className="text-xs text-slate-500">Avg. Attendance</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{stats.totalRecords}</p>
              <p className="text-xs text-slate-500">Total Records</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{dateFrom}-{dateTo}</p>
              <p className="text-xs text-slate-500">Date Range</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 md:p-5 mb-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Generate Report
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Report Type
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="attendance">Attendance Report</option>
              <option value="students">Student Report</option>
              <option value="performance">Performance Report</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              From Date
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              To Date
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button
            onClick={handleGenerateReport}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
            Generate Report
          </button>
          <button
            onClick={handleDownload}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Download CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-4 md:px-5 py-3 md:py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Student Attendance Summary</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 md:px-5 py-3 text-left text-sm font-semibold text-slate-900">Student</th>
                <th className="px-4 md:px-5 py-3 text-left text-sm font-semibold text-slate-900">Roll No</th>
                <th className="px-4 md:px-5 py-3 text-left text-sm font-semibold text-slate-900">Course</th>
                <th className="px-4 md:px-5 py-3 text-left text-sm font-semibold text-slate-900">Present</th>
                <th className="px-4 md:px-5 py-3 text-left text-sm font-semibold text-slate-900">Total</th>
                <th className="px-4 md:px-5 py-3 text-left text-sm font-semibold text-slate-900">%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayData.map((student) => (
                <tr key={student.studentId} className="hover:bg-slate-50">
                  <td className="px-4 md:px-5 py-3 text-sm text-slate-900">{student.name}</td>
                  <td className="px-4 md:px-5 py-3 text-sm text-slate-600">{student.rollNo}</td>
                  <td className="px-4 md:px-5 py-3 text-sm text-slate-600">{student.course}</td>
                  <td className="px-4 md:px-5 py-3 text-sm text-slate-600">{student.present}</td>
                  <td className="px-4 md:px-5 py-3 text-sm text-slate-600">{student.totalDays}</td>
                  <td className="px-4 md:px-5 py-3">
                    <span
                      className={`text-sm font-medium ${
                        student.percentage >= 90
                          ? "text-emerald-600"
                          : student.percentage >= 75
                          ? "text-amber-600"
                          : "text-red-600"
                      }`}
                    >
                      {student.percentage}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}