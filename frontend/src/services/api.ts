import { Student, StudentFormData, DashboardStats, AuthResponse, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper to get token
const getAuthHeaders = (): HeadersInit => {
  const token = localStorage.getItem('sms_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// Generic request handler
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers = {
    ...getAuthHeaders(),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.message || `Request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return data as T;
}

// Authentication API
export const authAPI = {
  signup: (userData: { name: string; email: string; password: string }) =>
    request<AuthResponse>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  signin: (credentials: { email: string; password: string }) =>
    request<AuthResponse>('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  getMe: () => request<{ user: User }>('/auth/me'),
};

// Students API
export const studentAPI = {
  getAll: (search: string = '') =>
    request<{ students: Student[]; count: number }>(
      `/students${search ? `?search=${encodeURIComponent(search)}` : ''}`
    ),

  getById: (id: string) => request<{ student: Student }>(`/students/${id}`),

  create: (data: StudentFormData) =>
    request<{ message: string; student: Student }>('/students', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: StudentFormData) =>
    request<{ message: string; student: Student }>(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    request<{ message: string }>(`/students/${id}`, {
      method: 'DELETE',
    }),

  getStats: () => request<DashboardStats>('/students/stats'),
};
