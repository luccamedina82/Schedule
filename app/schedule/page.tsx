"use client";
import React, { useMemo } from 'react';
import { HOURS, DAYS } from './utils/constants';
import { useScheduleSelection } from './hooks/useScheduleSelection';
import { isCellInSelection } from './utils/helpers';
import { ScheduleHeader } from './components/ScheduleHeader';
import { ScheduleCell } from './components/ScheduleCell';
import { HourLabel } from './components/HourLabel';
import { ReservationModal } from './components/ReservationModal';
import { ReservationActionsModal } from './components/ReservationActionsModal';

export default function AdminSchedule() {
  const {
    isSelecting,
    selectionStart,
    selectionEnd,
    reservas,
    pendingReservation,
    selectedReservation,
    overlapError,
    handleMouseDown,
    handleMouseEnter,
    handleMouseUp,
    confirmReservation,
    cancelReservation,
    selectReservationGroup,
    editSelectedReservation,
    deleteSelectedReservation,
    closeReservationActions,
    clearAllReservas
  } = useScheduleSelection(HOURS);

  // Calcular datos existentes para el modal de edición
  const existingReservationData = useMemo(() => {
    if (pendingReservation?.editingGroupId) {
      const reserva = reservas.find(r => r.groupId === pendingReservation.editingGroupId);
      if (reserva) {
        return {
          titulo: reserva.titulo,
          precio: reserva.precio,
          descripcion: reserva.descripcion,
          cliente: reserva.cliente,
          color: reserva.color
        };
      }
    }
    return undefined;
  }, [pendingReservation, reservas]);

  // Contar grupos únicos de reservas
  const uniqueReservationGroups = useMemo(() => {
    const groups = new Set(reservas.map(r => r.groupId));
    return groups.size;
  }, [reservas]);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Calendario de Horarios
          </h1>
          <p className="text-slate-600 mb-4">
            Arrastra para seleccionar múltiples horas. Click en reservas para editar o eliminar.
          </p>
          
          {/* Controls */}
          <div className="flex gap-3 items-center">
            <button
              onClick={clearAllReservas}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={reservas.length === 0}
            >
              Limpiar todo ({uniqueReservationGroups} reserva{uniqueReservationGroups !== 1 ? 's' : ''})
            </button>
            
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white border-2 border-slate-300 rounded"></div>
                <span className="text-slate-600">Disponible</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-linear-to-br from-emerald-500 to-emerald-600 rounded"></div>
                <span className="text-slate-600">Bloqueado</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-linear-to-br from-blue-200 to-blue-300 rounded"></div>
                <span className="text-slate-600">Seleccionando</span>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200">
          <div 
            className="select-none overflow-auto" 
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <div className="grid grid-cols-[100px_repeat(7,minmax(120px,1fr))] min-w-max">
              {/* Header Row */}
              <ScheduleHeader days={DAYS} />

              {/* Time Rows */}
              {HOURS.map((hour, hourIdx) => (
                <React.Fragment key={hour}>
                  <HourLabel hour={hour} />
                  
                  {DAYS.map((day) => {
                    const isBeingSelected = isCellInSelection(
                      day, 
                      hourIdx, 
                      selectionStart, 
                      selectionEnd
                    );
                    const reserva = reservas.find(r => r.dia === day && r.hora === hour);

                    return (
                      <ScheduleCell
                        key={`${day}-${hour}`}
                        day={day}
                        hour={hour}
                        hourIdx={hourIdx}
                        isBeingSelected={isBeingSelected}
                        isSelecting={isSelecting}
                        reserva={reserva}
                        onMouseDown={handleMouseDown}
                        onMouseEnter={handleMouseEnter}
                        onReservationClick={selectReservationGroup}
                      />
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-slate-500">
          {isSelecting && (
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium">
              ✨ Seleccionando horarios...
            </div>
          )}
          {overlapError && (
            <div className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium animate-pulse">
              ⚠️ No se puede seleccionar sobre reservas existentes
            </div>
          )}
        </div>
      </div>

      {/* Modal de Reserva */}
      <ReservationModal
        pendingReservation={pendingReservation}
        onConfirm={confirmReservation}
        onCancel={cancelReservation}
        existingData={existingReservationData}
      />

      {/* Modal de Acciones */}
      <ReservationActionsModal
        reservation={selectedReservation}
        onEdit={editSelectedReservation}
        onDelete={deleteSelectedReservation}
        onClose={closeReservationActions}
      />
    </div>
  );
}