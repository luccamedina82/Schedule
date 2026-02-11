import React from 'react';

interface HourLabelProps {
  hour: string;
}

export const HourLabel: React.FC<HourLabelProps> = ({ hour }) => {
  return (
    <div className="sticky left-0 z-10 h-20 border-b bg-linear-to-r from-slate-100 to-slate-50 border-r border-slate-300 flex items-center justify-center shadow-sm">
      <div className="text-sm font-semibold text-slate-700">{hour}</div>
    </div>
  );
};
