import React from 'react';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, LogOut, User as UserIcon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand / Logo */}
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-slate-900 text-white rounded flex items-center justify-center font-bold">
              <GraduationCap className="h-6 w-6 text-sky-400" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight">
                Student Management System
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                College Administration Portal • AWT Mini Project
              </p>
            </div>
          </div>

          {/* User info and Logout */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-slate-700 bg-slate-100 px-3 py-1.5 rounded border border-slate-200">
              <UserIcon className="h-4 w-4 text-slate-500" />
              <span className="font-medium text-slate-800">{user?.name}</span>
              <span className="text-xs bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-medium">
                Admin
              </span>
            </div>

            <button
              onClick={logout}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-red-700 hover:bg-red-50 rounded border border-slate-300 hover:border-red-200 transition-colors"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
