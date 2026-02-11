import { Reserva } from "../types";

export const isReservaInRange = (
  reserva: Reserva,
  dia: string,
  hora: string
): boolean => {
  return reserva.dia === dia && reserva.hora === hora;
};

export const isCellInSelection = (
  dia: string,
  hourIdx: number,
  selectionStart: { dia: string; index: number } | null,
  selectionEnd: number | null
): boolean => {
  if (!selectionStart || selectionEnd === null || dia !== selectionStart.dia) {
    return false;
  }
  const start = Math.min(selectionStart.index, selectionEnd);
  const end = Math.max(selectionStart.index, selectionEnd);
  return hourIdx >= start && hourIdx <= end;
};

// Verifica si hay alguna reserva en el rango especificado
export const hasReservationInRange = (
  dia: string,
  startIndex: number,
  endIndex: number,
  hours: string[],
  reservas: Reserva[]
): boolean => {
  const start = Math.min(startIndex, endIndex);
  const end = Math.max(startIndex, endIndex);
  
  for (let i = start; i <= end; i++) {
    const hora = hours[i];
    const tieneReserva = reservas.some(r => r.dia === dia && r.hora === hora);
    if (tieneReserva) {
      return true;
    }
  }
  
  return false;
};

// Encuentra el índice donde se debe detener la selección (cuando encuentra una reserva)
export const findSelectionLimit = (
  dia: string,
  startIndex: number,
  currentIndex: number,
  hours: string[],
  reservas: Reserva[]
): number => {
  const direction = currentIndex > startIndex ? 1 : -1;
  let checkIndex = startIndex;
  
  // Recorrer desde el inicio hasta el índice actual
  while (checkIndex !== currentIndex) {
    checkIndex += direction;
    const hora = hours[checkIndex];
    
    // Si encontramos una reserva, retornar el índice anterior
    const tieneReserva = reservas.some(r => r.dia === dia && r.hora === hora);
    if (tieneReserva) {
      return checkIndex - direction;
    }
  }
  
  return currentIndex;
};
