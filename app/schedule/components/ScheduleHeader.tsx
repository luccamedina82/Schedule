import React from 'react';
import { DAY_LABELS } from '../utils/constants';

interface ScheduleHeaderProps {
  days: string[];
}

export const ScheduleHeader: React.FC<ScheduleHeaderProps> = ({ days }) => {
  return (
    <>
      <div className="sticky top-0 z-20 bg-linear-to-br from-slate-800 to-slate-700 border-r border-b border-slate-600"></div>
      
      {days.map((day) => (
        <div
          key={day}
          className="sticky top-0 z-20 h-16 bg-linear-to-br from-slate-800 to-slate-700 border-r border-b border-slate-600 flex flex-col items-center justify-center text-white shadow-lg">

          <div className="text-sm font-semibold">{DAY_LABELS[day]}</div>
          <div className="text-[10px] opacity-75 mt-0.5">{day}</div>
        </div>
      ))}
    </>
  );
};
