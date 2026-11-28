import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: LucideIcon;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon: Icon }) => {
  return (
    <div className="bg-white rounded border border-slate-200 p-5 shadow-xs">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        <div className="h-11 w-11 rounded bg-slate-100 flex items-center justify-center text-slate-700 border border-slate-200">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};
