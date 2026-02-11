"use client";
import React from 'react';

const HOURS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function Schedule() {
  return (
    <div className="flex flex-col h-screen p-4 bg-gray-50">
      {/* Header con nombres de los días */}
      <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b bg-white shadow-sm rounded-t-lg overflow-hidden">
        <div className="text-gray-400 text-xs font-bold uppercase flex items-center justify-center bg-slate-50 border-r">
          Hora
        </div>
        {DAYS.map(day => (
          <div key={day} className="text-center py-3 font-bold text-slate-700 border-r last:border-r-0">
            {day}
          </div>
        ))}
      </div>

      {/* Cuerpo del Calendario */}
      <div className="flex-1 overflow-y-auto bg-white shadow-sm rounded-b-lg relative border-x border-b">
        <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr_1fr_1fr]">
          {HOURS.map((hour, hourIdx) => (
            <React.Fragment key={hour}>
              <div className="h-20 border-r border-b flex items-center justify-center text-sm text-gray-500 bg-slate-50 sticky left-0 z-10">
                {hour}
              </div>
              
              {DAYS.map((day, dayIdx) => (
                <div 
                  key={`${dayIdx}-${hourIdx}`} 
                  className="h-20 border-r border-b last:border-r-0 hover:bg-emerald-50 transition-colors cursor-pointer relative group"
                >
                  <span className="absolute inset-0 flex items-center justify-center text-emerald-400 opacity-0 group-hover:opacity-100 text-2xl font-light">
                    +
                  </span>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}