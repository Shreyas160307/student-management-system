import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '../components/Navbar';
import { StatCard } from '../components/StatCard';
import { StudentTable } from '../components/StudentTable';
import { StudentModal } from '../components/StudentModal';
import { StudentViewModal } from '../components/StudentViewModal';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
import { studentAPI } from '../services/api';
import { Student, StudentFormData, DashboardStats } from '../types';
import { Users, Building2, CheckCircle2, AlertCircle, Database } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    departmentStats: [],
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Auto-dismiss alert
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => {
        setAlert(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  // Fetch all students and stats
  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [studentsRes, statsRes] = await Promise.all([
        studentAPI.getAll(),
        studentAPI.getStats(),
      ]);
      setStudents(studentsRes.students || []);
      setStats(statsRes);
    } catch (err: any) {
      console.error('Error fetching dashboard data:', err);
      setAlert({
        type: 'error',
        message: err.message || 'Failed to connect to backend server or database.',
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Action handlers
  const handleAddNew = () => {
    setSelectedStudent(null);
    setFormMode('add');
    setIsFormModalOpen(true);
  };

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setFormMode('edit');
    setIsFormModalOpen(true);
  };

  const handleView = (student: Student) => {
    setSelectedStudent(student);
    setIsViewModalOpen(true);
  };

  const handleDeletePrompt = (student: Student) => {
    setSelectedStudent(student);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (formData: StudentFormData) => {
    if (formMode === 'add') {
      const res = await studentAPI.create(formData);
      setAlert({ type: 'success', message: res.message || 'Student added successfully!' });
    } else if (formMode === 'edit' && selectedStudent) {
      const res = await studentAPI.update(selectedStudent._id, formData);
      setAlert({ type: 'success', message: res.message || 'Student updated successfully!' });
    }
    await fetchData();
  };

  const handleDeleteConfirm = async () => {
    if (!selectedStudent) return;
    try {
      setIsDeleting(true);
      const res = await studentAPI.delete(selectedStudent._id);
      setAlert({ type: 'success', message: res.message || 'Student deleted successfully.' });
      setIsDeleteModalOpen(false);
      setSelectedStudent(null);
      await fetchData();
    } catch (err: any) {
      setAlert({ type: 'error', message: err.message || 'Failed to delete student record.' });
    } finally {
      setIsDeleting(false);
    }
  };

  // Unique departments count
  const activeDepartmentsCount = stats.departmentStats?.length || 0;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Banner Alert Notification */}
        {alert && (
          <div
            className={`p-4 rounded border flex items-center justify-between transition-all ${
              alert.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              {alert.type === 'success' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
              )}
              <span className="text-sm font-medium">{alert.message}</span>
            </div>
            <button
              onClick={() => setAlert(null)}
              className="text-xs font-semibold hover:underline ml-4"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Dashboard Title & Overview Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-2 border-b border-slate-200 gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Student Records Management
            </h2>
            <p className="text-sm text-slate-500">
              Manage student enrollment, academic records, and department allocations.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-xs font-medium text-slate-600 bg-white px-3 py-1.5 rounded border border-slate-200">
            <Database className="h-3.5 w-3.5 text-emerald-600" />
            <span>MongoDB Local / Compass Ready</span>
          </div>
        </div>

        {/* Stat Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard
            title="Total Enrolled Students"
            value={stats.totalStudents}
            subtitle="Registered in database"
            icon={Users}
          />
          <StatCard
            title="Academic Departments"
            value={activeDepartmentsCount}
            subtitle="Active engineering & sciences"
            icon={Building2}
          />
          <StatCard
            title="Database Status"
            value="Connected"
            subtitle="MongoDB Atlas / Local Compass"
            icon={Database}
          />
        </div>

        {/* Student Records Table Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">
              Student Records Directory
            </h3>
            <span className="text-xs text-slate-500">
              CRUD Operations: Create, Read, Update, Delete
            </span>
          </div>

          <StudentTable
            students={students}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDeletePrompt}
            onAddNew={handleAddNew}
            isLoading={isLoading}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        <p>
          College Advanced Web Technologies (AWT) Mini Project • React + TypeScript + Node.js + Express + MongoDB
        </p>
      </footer>

      {/* Modals */}
      <StudentModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={selectedStudent}
        mode={formMode}
      />

      <StudentViewModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedStudent(null);
        }}
        student={selectedStudent}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedStudent(null);
        }}
        onConfirm={handleDeleteConfirm}
        student={selectedStudent}
        isDeleting={isDeleting}
      />
    </div>
  );
};
