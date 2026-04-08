import { Student, AttendanceRecord, Stats } from "./types";

export const mockStudents: Student[] = [
  {
    id: "1",
    name: "Arjun Sharma",
    rollNo: "CS2021001",
    email: "arjun.sharma@college.edu",
    phone: "+91 98765 43210",
    course: "Computer Science",
    semester: "6th",
    admissionDate: "2021-08-15",
  },
  {
    id: "2",
    name: "Priya Patel",
    rollNo: "CS2021002",
    email: "priya.patel@college.edu",
    phone: "+91 98765 43211",
    course: "Computer Science",
    semester: "6th",
    admissionDate: "2021-08-16",
  },
  {
    id: "3",
    name: "Rahul Kumar",
    rollNo: "IT2022001",
    email: "rahul.kumar@college.edu",
    phone: "+91 98765 43212",
    course: "Information Technology",
    semester: "4th",
    admissionDate: "2022-08-10",
  },
  {
    id: "4",
    name: "Sneha Reddy",
    rollNo: "EC2022001",
    email: "sneha.reddy@college.edu",
    phone: "+91 98765 43213",
    course: "Electronics & Comm",
    semester: "4th",
    admissionDate: "2022-08-12",
  },
  {
    id: "5",
    name: "Amit Singh",
    rollNo: "ME2023001",
    email: "amit.singh@college.edu",
    phone: "+91 98765 43214",
    course: "Mechanical Engineering",
    semester: "2nd",
    admissionDate: "2023-08-01",
  },
];

export const mockAttendance: AttendanceRecord[] = [
  { id: "1", studentId: "1", studentName: "Arjun Sharma", date: "2026-04-06", status: "present" },
  { id: "2", studentId: "2", studentName: "Priya Patel", date: "2026-04-06", status: "present" },
  { id: "3", studentId: "3", studentName: "Rahul Kumar", date: "2026-04-06", status: "late" },
  { id: "4", studentId: "4", studentName: "Sneha Reddy", date: "2026-04-06", status: "absent" },
  { id: "5", studentId: "5", studentName: "Amit Singh", date: "2026-04-06", status: "present" },
];

export const getStats = (): Stats => ({
  totalStudents: mockStudents.length,
  presentToday: mockAttendance.filter((a) => a.date === "2026-04-06" && a.status === "present").length,
  absentToday: mockAttendance.filter((a) => a.date === "2026-04-06" && a.status === "absent").length,
  totalAttendance: mockAttendance.length,
});
