"use client";

import AppLayout from "@/components/AppLayout";
import { Clock } from "lucide-react";

export default function TimetablePage() {
  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const timetable = {
    Monday: [
      { time: "09:00 - 10:00", subject: "Data Structures", room: "Room 101" },
      { time: "10:00 - 11:00", subject: "Database Management", room: "Room 102" },
      { time: "11:00 - 11:15", subject: "Break", room: "-" },
      { time: "11:15 - 12:15", subject: "Operating Systems", room: "Room 103" },
      { time: "12:15 - 01:15", subject: "Computer Networks", room: "Room 104" },
    ],
    Tuesday: [
      { time: "09:00 - 10:00", subject: "Database Management", room: "Room 102" },
      { time: "10:00 - 11:00", subject: "Data Structures", room: "Room 101" },
      { time: "11:00 - 11:15", subject: "Break", room: "-" },
      { time: "11:15 - 12:15", subject: "Computer Networks", room: "Room 104" },
      { time: "12:15 - 01:15", subject: "Operating Systems", room: "Room 103" },
    ],
    Wednesday: [
      { time: "09:00 - 10:00", subject: "Operating Systems", room: "Room 103" },
      { time: "10:00 - 11:00", subject: "Computer Networks", room: "Room 104" },
      { time: "11:00 - 11:15", subject: "Break", room: "-" },
      { time: "11:15 - 12:15", subject: "Data Structures", room: "Room 101" },
      { time: "12:15 - 01:15", subject: "Database Management", room: "Room 102" },
    ],
    Thursday: [
      { time: "09:00 - 10:00", subject: "Computer Networks", room: "Room 104" },
      { time: "10:00 - 11:00", subject: "Operating Systems", room: "Room 103" },
      { time: "11:00 - 11:15", subject: "Break", room: "-" },
      { time: "11:15 - 12:15", subject: "Database Management", room: "Room 102" },
      { time: "12:15 - 01:15", subject: "Data Structures", room: "Room 101" },
    ],
    Friday: [
      { time: "09:00 - 10:00", subject: "Data Structures Lab", room: "Lab 201" },
      { time: "10:00 - 11:00", subject: "Database Lab", room: "Lab 202" },
      { time: "11:00 - 11:15", subject: "Break", room: "-" },
      { time: "11:15 - 12:15", subject: "Operating Systems", room: "Room 103" },
      { time: "12:15 - 01:15", subject: "Computer Networks", room: "Room 104" },
    ],
    Saturday: [
      { time: "09:00 - 10:00", subject: "Seminar", room: "Room 101" },
      { time: "10:00 - 11:00", subject: "Project Work", room: "Lab 201" },
      { time: "11:00 - 11:15", subject: "Break", room: "-" },
      { time: "11:15 - 12:15", subject: "Sports Activity", room: "Ground" },
      { time: "12:15 - 01:15", subject: "Self Study", room: "Library" },
    ],
  };

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">View Timetable</h1>
        <p className="text-slate-500">Weekly class schedule</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 md:px-5 py-3 md:py-4 text-left text-sm font-semibold text-slate-900">Day</th>
                <th className="px-4 md:px-5 py-3 md:py-4 text-left text-sm font-semibold text-slate-900">Time</th>
                <th className="px-4 md:px-5 py-3 md:py-4 text-left text-sm font-semibold text-slate-900">Subject</th>
                <th className="px-4 md:px-5 py-3 md:py-4 text-left text-sm font-semibold text-slate-900">Room</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {weekDays.map((day) =>
                timetable[day as keyof typeof timetable].map((slot, index) => (
                  <tr key={`${day}-${index}`} className="hover:bg-slate-50">
                    {index === 0 && (
                      <td rowSpan={timetable[day as keyof typeof timetable].length} className="px-4 md:px-5 py-3 md:py-4 text-sm font-medium text-slate-900 align-top">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-400" />
                          {day}
                        </div>
                      </td>
                    )}
                    <td className="px-4 md:px-5 py-3 md:py-4 text-sm text-slate-600">{slot.time}</td>
                    <td className="px-4 md:px-5 py-3 md:py-4 text-sm text-slate-900">{slot.subject}</td>
                    <td className="px-4 md:px-5 py-3 md:py-4 text-sm text-slate-600">{slot.room}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}