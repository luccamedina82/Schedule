import React from 'react';
import { ReservationGroup } from '../types';
import { DAY_LABELS } from '../utils/constants';

interface ReservationActionsModalProps {
  reservation: ReservationGroup | null;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

export const ReservationActionsModal: React.FC<ReservationActionsModalProps> = ({
  reservation,
  onEdit,
  onDelete,
  onClose
}) => {
  if (!reservation) return null;

  const horaInicio = reservation.horas[0];
  const horaFin = reservation.horas[reservation.horas.length - 1];
  const duracion = reservation.horas.length;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 m-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">
            {reservation.titulo || 'Reserva'}
          </h2>
          <div className="text-sm text-slate-600 space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold">📅 Día:</span>
              <span>{DAY_LABELS[reservation.dia]} ({reservation.dia})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">🕐 Horario:</span>
              <span>{horaInicio} - {horaFin}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">⏱️ Duración:</span>
              <span>{duracion} hora{duracion > 1 ? 's' : ''}</span>
            </div>
            {reservation.cliente && (
              <div className="flex items-center gap-2">
                <span className="font-semibold">👤 Cliente:</span>
                <span>{reservation.cliente}</span>
              </div>
            )}
            {reservation.precio && (
              <div className="flex items-center gap-2">
                <span className="font-semibold">💰 Precio:</span>
                <span className="text-emerald-600 font-bold">${reservation.precio}</span>
              </div>
            )}
            {reservation.descripcion && (
              <div className="mt-3 p-3 bg-slate-50 rounded-lg">
                <span className="font-semibold block mb-1">📝 Notas:</span>
                <span className="text-slate-700">{reservation.descripcion}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onEdit}
            className="flex-1 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <span>✏️</span>
            Editar
          </button>
          <button
            onClick={onDelete}
            className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <span>🗑️</span>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};
