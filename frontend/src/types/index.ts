export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Student {
  _id: string;
  name: string;
  rollNumber: string;
  email: string;
  department: string;
  semester: string;
  phone: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface StudentFormData {
  name: string;
  rollNumber: string;
  email: string;
  department: string;
  semester: string;
  phone: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface DepartmentStat {
  _id: string;
  count: number;
}

export interface DashboardStats {
  totalStudents: number;
  departmentStats: DepartmentStat[];
}
