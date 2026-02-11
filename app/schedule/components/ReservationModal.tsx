import React, { useState, useEffect } from 'react';
import { PendingReservation } from '../types';
import { DAY_LABELS } from '../utils/constants';

interface ReservationModalProps {
  pendingReservation: PendingReservation | null;
  onConfirm: (detalles: {
    titulo?: string;
    precio?: number;
    descripcion?: string;
    cliente?: string;
    color?: string;
  }) => void;
  onCancel: () => void;
  existingData?: {
    titulo?: string;
    precio?: number;
    descripcion?: string;
    cliente?: string;
    color?: string;
  };
}

const COLOR_OPTIONS = [
  { value: 'emerald', label: 'Verde', class: 'bg-emerald-500' },
  { value: 'blue', label: 'Azul', class: 'bg-blue-500' },
  { value: 'purple', label: 'Morado', class: 'bg-purple-500' },
  { value: 'orange', label: 'Naranja', class: 'bg-orange-500' },
  { value: 'pink', label: 'Rosa', class: 'bg-pink-500' },
  { value: 'red', label: 'Rojo', class: 'bg-red-500' },
];

export const ReservationModal: React.FC<ReservationModalProps> = ({
  pendingReservation,
  onConfirm,
  onCancel,
  existingData
}) => {
  const [titulo, setTitulo] = useState('');
  const [precio, setPrecio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [cliente, setCliente] = useState('');
  const [color, setColor] = useState('emerald');

  // Cargar datos existentes cuando se está editando
  useEffect(() => {
    if (pendingReservation && existingData) {
      setTitulo(existingData.titulo || '');
      setPrecio(existingData.precio ? existingData.precio.toString() : '');
      setDescripcion(existingData.descripcion || '');
      setCliente(existingData.cliente || '');
      setColor(existingData.color || 'emerald');
    } else {
      // Reset cuando es nueva reserva
      setTitulo('');
      setPrecio('');
      setDescripcion('');
      setCliente('');
      setColor('emerald');
    }
  }, [pendingReservation, existingData]);

  if (!pendingReservation) return null;

  const isEditing = !!pendingReservation.editingGroupId;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    onConfirm({
      titulo: titulo || undefined,
      precio: precio ? parseFloat(precio) : undefined,
      descripcion: descripcion || undefined,
      cliente: cliente || undefined,
      color: color || undefined,
    });

    // Reset form
    setTitulo('');
    setPrecio('');
    setDescripcion('');
    setCliente('');
    setColor('emerald');
  };

  const horaInicio = pendingReservation.horas[0];
  const horaFin = pendingReservation.horas[pendingReservation.horas.length - 1];
  const duracion = pendingReservation.horas.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 m-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {isEditing ? 'Editar Reserva' : 'Nueva Reserva'}
          </h2>
          <div className="text-sm text-slate-600 space-y-1">
            <p>
              <span className="font-semibold">Día:</span> {DAY_LABELS[pendingReservation.dia]} ({pendingReservation.dia})
            </p>
            <p>
              <span className="font-semibold">Horario:</span> {horaInicio} - {horaFin}
            </p>
            <p>
              <span className="font-semibold">Duración:</span> {duracion} hora{duracion > 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Título */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Título de la reserva
            </label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej: Clase de yoga, Reunión, etc."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {/* Cliente */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Cliente / Persona
            </label>
            <input
              type="text"
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              placeholder="Nombre del cliente"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {/* Precio */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Precio ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Características / Notas
            </label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Detalles adicionales..."
              rows={3}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Color de la reserva
            </label>
            <div className="grid grid-cols-6 gap-2">
              {COLOR_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setColor(option.value)}
                  className={`h-10 rounded-lg ${option.class} transition-all ${
                    color === option.value
                      ? 'ring-4 ring-slate-400 ring-offset-2 scale-110'
                      : 'hover:scale-105'
                  }`}
                  title={option.label}
                />
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors shadow-md"
            >
              {isEditing ? 'Actualizar Reserva' : 'Confirmar Reserva'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
