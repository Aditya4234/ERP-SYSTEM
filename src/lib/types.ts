export interface Student {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  phone: string;
  course: string;
  semester: string;
  admissionDate: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: "present" | "absent" | "late";
}

export interface Stats {
  totalStudents: number;
  presentToday: number;
  absentToday: number;
  totalAttendance: number;
}

export type UserRole = "admin" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  studentId?: string;
}
