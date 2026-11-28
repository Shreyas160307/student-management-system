import React from 'react';
import { Student } from '../types';
import { X, User, Mail, Phone, BookOpen, Layers, Hash, Calendar } from 'lucide-react';

interface StudentViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
}

export const StudentViewModal: React.FC<StudentViewModalProps> = ({
  isOpen,
  onClose,
  student,
}) => {
  if (!isOpen || !student) return null;

  const formattedDate = student.createdAt
    ? new Date(student.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'N/A';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="bg-white rounded-lg border border-slate-200 shadow-xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Student Profile</h3>
            <p className="text-xs text-slate-500">Official College Record Details</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 rounded p-1 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
            <div className="h-12 w-12 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-700 font-bold text-lg">
              {student.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">{student.name}</h4>
              <span className="inline-block px-2 py-0.5 text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200 rounded">
                Roll No: {student.rollNumber}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 text-sm">
            <div className="flex items-center text-slate-700">
              <Mail className="h-4 w-4 text-slate-400 mr-3 shrink-0" />
              <div>
                <span className="text-xs text-slate-500 block">Email Address</span>
                <span className="font-medium">{student.email}</span>
              </div>
            </div>

            <div className="flex items-center text-slate-700">
              <Phone className="h-4 w-4 text-slate-400 mr-3 shrink-0" />
              <div>
                <span className="text-xs text-slate-500 block">Phone Number</span>
                <span className="font-medium">{student.phone}</span>
              </div>
            </div>

            <div className="flex items-center text-slate-700">
              <BookOpen className="h-4 w-4 text-slate-400 mr-3 shrink-0" />
              <div>
                <span className="text-xs text-slate-500 block">Department</span>
                <span className="font-medium">{student.department}</span>
              </div>
            </div>

            <div className="flex items-center text-slate-700">
              <Layers className="h-4 w-4 text-slate-400 mr-3 shrink-0" />
              <div>
                <span className="text-xs text-slate-500 block">Semester</span>
                <span className="font-medium">{student.semester} Semester</span>
              </div>
            </div>

            <div className="flex items-center text-slate-700">
              <Calendar className="h-4 w-4 text-slate-400 mr-3 shrink-0" />
              <div>
                <span className="text-xs text-slate-500 block">Registration Date</span>
                <span className="font-medium">{formattedDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 text-white text-sm font-medium rounded hover:bg-slate-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
