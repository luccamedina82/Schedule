import React from 'react';
import { Reserva } from '../types';

interface ScheduleCellProps {
  day: string;
  hour: string;
  hourIdx: number;
  isBeingSelected: boolean;
  isSelecting: boolean;
  reserva?: Reserva;
  onMouseDown: (dia: string, index: number) => void;
  onMouseEnter: (index: number) => void;
  onReservationClick?: (groupId: string) => void;
}

export const ScheduleCell: React.FC<ScheduleCellProps> = ({
  day,
  hour,
  hourIdx,
  isBeingSelected,
  isSelecting,
  reserva,
  onMouseDown,
  onMouseEnter,
  onReservationClick
}) => {
  const getCellClassName = () => {
    const baseCursor = reserva 
      ? (isSelecting ? "cursor-not-allowed" : "cursor-pointer")
      : "cursor-pointer";
    const base = `h-20 border-r border-b relative transition-all duration-200 ${baseCursor}`;
    
    if (reserva) {
      const colorClass = getColorClass(reserva.color || 'emerald');
      const opacityClass = isSelecting ? "opacity-75" : "";
      return `${base} ${colorClass} ${opacityClass} text-white shadow-md`;
    }
    
    if (isBeingSelected) {
      return `${base} bg-linear-to-br from-blue-200 to-blue-300 shadow-inner`;
    }
    
    return `${base} bg-white hover:bg-slate-50`;
  };

  const getColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      emerald: 'bg-linear-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700',
      blue: 'bg-linear-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      purple: 'bg-linear-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
      orange: 'bg-linear-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700',
      pink: 'bg-linear-to-br from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700',
      red: 'bg-linear-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
    };
    return colorMap[color] || colorMap.emerald;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    // Solo responder al botón izquierdo (button === 0)
    if (e.button !== 0) return;
    
    // Si hay una reserva, no iniciar selección
    if (reserva) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onMouseDown(day, hourIdx);
  };

  const handleClick = (e: React.MouseEvent) => {
    // Solo responder al botón izquierdo
    if (e.button !== 0) return;
    
    if (reserva && onReservationClick) {
      e.preventDefault();
      e.stopPropagation();
      onReservationClick(reserva.groupId);
    }
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseEnter={() => onMouseEnter(hourIdx)}
      onClick={handleClick}
      className={getCellClassName()}
      title={reserva ? `${day} ${hour} - Click para opciones` : `${day} ${hour}`}
    >
      {reserva && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
          {reserva.titulo && (
            <div className="text-xs font-bold mb-0.5 truncate w-full">{reserva.titulo}</div>
          )}
          {reserva.cliente && (
            <div className="text-[10px] opacity-90 truncate w-full">{reserva.cliente}</div>
          )}
          {reserva.precio && (
            <div className="text-xs font-semibold mt-0.5">${reserva.precio}</div>
          )}
          {!reserva.titulo && !reserva.cliente && !reserva.precio && (
            <>
              <div className="text-xs font-semibold opacity-90">Reservado</div>
              <div className="text-[10px] mt-1 opacity-75">Click para opciones</div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
