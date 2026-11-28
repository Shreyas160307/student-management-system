import React, { useState } from 'react';
import { Student } from '../types';
import { Eye, Edit2, Trash2, Search, Filter, Plus, Users } from 'lucide-react';

interface StudentTableProps {
  students: Student[];
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  onAddNew: () => void;
  isLoading: boolean;
}

export const StudentTable: React.FC<StudentTableProps> = ({
  students,
  onView,
  onEdit,
  onDelete,
  onAddNew,
  isLoading,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');

  // Filter students by search term and selected department
  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.phone.includes(searchTerm);

    const matchesDept = selectedDept === 'ALL' || s.department === selectedDept;

    return matchesSearch && matchesDept;
  });

  const departments = Array.from(new Set(students.map((s) => s.department)));

  return (
    <div className="bg-white rounded border border-slate-200 overflow-hidden shadow-xs">
      {/* Table Toolbar */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 max-w-xl">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, roll no, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900"
            />
          </div>

          <div className="relative sm:w-56">
            <Filter className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900"
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Add Student Button */}
        <button
          onClick={onAddNew}
          className="inline-flex items-center justify-center space-x-1.5 px-3.5 py-1.5 bg-slate-900 text-white text-sm font-medium rounded hover:bg-slate-800 transition-colors shadow-xs"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Student</span>
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100/70 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
            <tr>
              <th scope="col" className="px-5 py-3">Roll No</th>
              <th scope="col" className="px-5 py-3">Student Name</th>
              <th scope="col" className="px-5 py-3">Department</th>
              <th scope="col" className="px-5 py-3">Semester</th>
              <th scope="col" className="px-5 py-3">Contact</th>
              <th scope="col" className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                  <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-slate-900 border-t-transparent mr-2 align-middle"></div>
                  Loading student records...
                </td>
              </tr>
            ) : filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center">
                  <div className="flex flex-col items-center justify-center text-slate-400">
                    <Users className="h-10 w-10 text-slate-300 mb-2" />
                    <p className="text-slate-600 font-medium text-sm">No student records found</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {searchTerm || selectedDept !== 'ALL'
                        ? 'Try clearing the search query or department filter.'
                        : 'Get started by clicking the "Add New Student" button above.'}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <tr key={student._id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-900">
                    <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-200">
                      {student.rollNumber}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-900">
                    {student.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {student.department}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {student.semester} Sem
                  </td>
                  <td className="px-5 py-3.5 text-slate-500 text-xs">
                    <div>{student.email}</div>
                    <div className="text-slate-400 mt-0.5">{student.phone}</div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center space-x-1">
                      <button
                        onClick={() => onView(student)}
                        className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onEdit(student)}
                        className="p-1.5 text-slate-600 hover:text-sky-700 hover:bg-sky-50 rounded transition-colors"
                        title="Edit Student"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(student)}
                        className="p-1.5 text-slate-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                        title="Delete Student"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex justify-between items-center">
        <span>
          Showing <strong className="text-slate-700">{filteredStudents.length}</strong> of{' '}
          <strong className="text-slate-700">{students.length}</strong> total records
        </span>
        <span className="text-slate-400">Database: MongoDB</span>
      </div>
    </div>
  );
};
