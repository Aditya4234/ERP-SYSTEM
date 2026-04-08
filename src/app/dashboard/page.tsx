"use client";

import AppLayout from "@/components/AppLayout";
import { getStats, mockStudents, mockAttendance } from "@/lib/data";
import { Users, ClipboardCheck, UserCheck, UserX, TrendingUp, Calendar, Bell } from "lucide-react";

export default function DashboardPage() {
  const stats = getStats();
  const recentStudents = mockStudents.slice(0, 3);
  const todayAttendance = mockAttendance.filter((a) => a.date === "2026-04-06");

  const statCards = [
    { label: "Total Students", value: stats.totalStudents, icon: Users, color: "bg-blue-500", trend: "+12" },
    { label: "Present Today", value: stats.presentToday, icon: UserCheck, color: "bg-emerald-500", trend: "+5" },
    { label: "Absent Today", value: stats.absentToday, icon: UserX, color: "bg-red-500", trend: "-2" },
    { label: "Attendance Rate", value: "96%", icon: TrendingUp, color: "bg-amber-500", trend: "+3%" },
  ];

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500">Welcome back! Here&apos;s what&apos;s happening today.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                  {stat.trend}
                </span>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-xs md:text-sm text-slate-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-4 md:px-5 py-3 md:py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Recent Students</h2>
            <a href="/students" className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
              View All
            </a>
          </div>
          <div className="divide-y divide-slate-100">
            {recentStudents.map((student) => (
              <div key={student.id} className="px-4 md:px-5 py-3 md:py-4 flex items-center justify-between hover:bg-slate-50">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-200 flex items-center justify-center">
                    <span className="text-xs md:text-sm font-medium text-slate-600">
                      {student.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 text-sm md:text-base">{student.name}</p>
                    <p className="text-xs md:text-sm text-slate-500">{student.rollNo}</p>
                  </div>
                </div>
                <span className="text-xs md:text-sm text-slate-500 hidden sm:block">{student.course}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-4 md:px-5 py-3 md:py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Today&apos;s Attendance</h2>
            <a href="/attendance" className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
              View All
            </a>
          </div>
          <div className="p-4 md:p-5">
            <div className="flex items-center gap-4 mb-4">
              <Calendar className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Monday, April 6, 2026</span>
            </div>
            <div className="flex gap-4 md:gap-6">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <div>
                  <p className="text-xl md:text-2xl font-bold text-slate-900">
                    {todayAttendance.filter((a) => a.status === "present").length}
                  </p>
                  <p className="text-xs text-slate-500">Present</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div>
                  <p className="text-xl md:text-2xl font-bold text-slate-900">
                    {todayAttendance.filter((a) => a.status === "late").length}
                  </p>
                  <p className="text-xs text-slate-500">Late</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div>
                  <p className="text-xl md:text-2xl font-bold text-slate-900">
                    {todayAttendance.filter((a) => a.status === "absent").length}
                  </p>
                  <p className="text-xs text-slate-500">Absent</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 md:mt-6 bg-white rounded-xl shadow-sm border border-slate-100 p-4 md:p-5">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-5 h-5 text-slate-400" />
          <h2 className="font-semibold text-slate-900">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <a href="/students" className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition">
            <Users className="w-5 h-5 md:w-6 md:h-6 text-slate-600" />
            <span className="text-xs md:text-sm font-medium text-slate-700">Add Student</span>
          </a>
          <a href="/attendance" className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition">
            <ClipboardCheck className="w-5 h-5 md:w-6 md:h-6 text-slate-600" />
            <span className="text-xs md:text-sm font-medium text-slate-700">Mark Attendance</span>
          </a>
          <a href="/timetable" className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition">
            <Calendar className="w-5 h-5 md:w-6 md:h-6 text-slate-600" />
            <span className="text-xs md:text-sm font-medium text-slate-700">View Timetable</span>
          </a>
          <a href="/report" className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition">
            <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-slate-600" />
            <span className="text-xs md:text-sm font-medium text-slate-700">Generate Report</span>
          </a>
        </div>
      </div>
    </AppLayout>
  );
}