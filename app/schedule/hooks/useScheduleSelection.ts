import { useState, useCallback } from 'react';
import { Reserva, SelectionState, PendingReservation, ReservationGroup } from '../types';
import { findSelectionLimit, hasReservationInRange } from '../utils/helpers';

export const useScheduleSelection = (hours: string[]) => {
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionStart, setSelectionStart] = useState<SelectionState | null>(null);
  const [selectionEnd, setSelectionEnd] = useState<number | null>(null);
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [pendingReservation, setPendingReservation] = useState<PendingReservation | null>(null);
  const [selectedReservation, setSelectedReservation] = useState<ReservationGroup | null>(null);
  const [overlapError, setOverlapError] = useState(false);

  const handleMouseDown = useCallback((dia: string, index: number) => {
    setIsSelecting(true);
    setSelectionStart({ dia, index });
    setSelectionEnd(index);
  }, []);

  const handleMouseEnter = useCallback((index: number) => {
    if (isSelecting && selectionStart) {
      // Encontrar el límite de selección (se detiene antes de una reserva)
      const limitedIndex = findSelectionLimit(
        selectionStart.dia,
        selectionStart.index,
        index,
        hours,
        reservas
      );
      setSelectionEnd(limitedIndex);
    }
  }, [isSelecting, selectionStart, hours, reservas]);

  const handleMouseUp = useCallback((e?: React.MouseEvent) => {
    // Solo responder al botón izquierdo
    if (e && e.button !== 0) return;
    
    if (isSelecting && selectionStart && selectionEnd !== null) {
      const start = Math.min(selectionStart.index, selectionEnd);
      const end = Math.max(selectionStart.index, selectionEnd);
      
      // Validar que no haya solapamientos en el rango final
      const haySolapamiento = hasReservationInRange(
        selectionStart.dia,
        start,
        end,
        hours,
        reservas
      );

      if (haySolapamiento) {
        // Si hay solapamiento, mostrar error y no crear la reserva pendiente
        setOverlapError(true);
        setTimeout(() => setOverlapError(false), 2000);
        setIsSelecting(false);
        setSelectionStart(null);
        setSelectionEnd(null);
        return;
      }
      
      // Obtener las horas del rango
      const horasSeleccionadas = [];
      for (let i = start; i <= end; i++) {
        horasSeleccionadas.push(hours[i]);
      }

      // Crear reserva pendiente en lugar de crear reservas directamente
      setPendingReservation({
        dia: selectionStart.dia,
        startIndex: start,
        endIndex: end,
        horas: horasSeleccionadas
      });
    }
    
    // Reset selection state
    setIsSelecting(false);
    setSelectionStart(null);
    setSelectionEnd(null);
  }, [isSelecting, selectionStart, selectionEnd, hours, reservas]);

  const confirmReservation = useCallback((detalles: {
    titulo?: string;
    precio?: number;
    descripcion?: string;
    cliente?: string;
    color?: string;
  }) => {
    if (!pendingReservation) return;

    const groupId = pendingReservation.editingGroupId || `group-${Date.now()}-${Math.random()}`;

    // Si estamos editando, eliminar las reservas antiguas del grupo
    if (pendingReservation.editingGroupId) {
      setReservas(prev => prev.filter(r => r.groupId !== pendingReservation.editingGroupId));
    }

    const nuevasReservas: Reserva[] = pendingReservation.horas.map(hora => ({
      id: `${pendingReservation.dia}-${hora}-${Date.now()}-${Math.random()}`,
      groupId,
      dia: pendingReservation.dia,
      hora,
      estado: 'reservado',
      ...detalles
    }));

    setReservas(prev => [...prev, ...nuevasReservas]);
    setPendingReservation(null);
  }, [pendingReservation]);

  const cancelReservation = useCallback(() => {
    setPendingReservation(null);
  }, []);

  const selectReservationGroup = useCallback((groupId: string) => {
    const reservasDelGrupo = reservas.filter(r => r.groupId === groupId);
    if (reservasDelGrupo.length === 0) return;

    const primeraReserva = reservasDelGrupo[0];
    const horasOrdenadas = reservasDelGrupo.map(r => r.hora).sort();

    const group: ReservationGroup = {
      groupId,
      dia: primeraReserva.dia,
      horas: horasOrdenadas,
      titulo: primeraReserva.titulo,
      precio: primeraReserva.precio,
      descripcion: primeraReserva.descripcion,
      cliente: primeraReserva.cliente,
      color: primeraReserva.color
    };

    setSelectedReservation(group);
  }, [reservas]);

  const editSelectedReservation = useCallback(() => {
    if (!selectedReservation) return;

    const startIndex = hours.indexOf(selectedReservation.horas[0]);
    const endIndex = hours.indexOf(selectedReservation.horas[selectedReservation.horas.length - 1]);

    setPendingReservation({
      dia: selectedReservation.dia,
      startIndex,
      endIndex,
      horas: selectedReservation.horas,
      editingGroupId: selectedReservation.groupId
    });

    setSelectedReservation(null);
  }, [selectedReservation, hours]);

  const deleteSelectedReservation = useCallback(() => {
    if (!selectedReservation) return;

    setReservas(prev => prev.filter(r => r.groupId !== selectedReservation.groupId));
    setSelectedReservation(null);
  }, [selectedReservation]);

  const closeReservationActions = useCallback(() => {
    setSelectedReservation(null);
  }, []);

  const removeReserva = useCallback((id: string) => {
    setReservas(prev => prev.filter(r => r.id !== id));
  }, []);

  const removeReservaGroup = useCallback((groupId: string) => {
    setReservas(prev => prev.filter(r => r.groupId !== groupId));
  }, []);

  const clearAllReservas = useCallback(() => {
    setReservas([]);
  }, []);

  return {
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
    removeReserva,
    removeReservaGroup,
    clearAllReservas
  };
};
