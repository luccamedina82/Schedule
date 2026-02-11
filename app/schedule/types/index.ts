export interface Reserva {
  id: string;
  groupId: string; // ID compartido por todas las celdas de la misma reserva
  dia: string;
  hora: string;
  estado: 'bloqueado' | 'disponible' | 'reservado';
  titulo?: string;
  precio?: number;
  descripcion?: string;
  cliente?: string;
  color?: string;
}

export interface SelectionState {
  dia: string;
  index: number;
}

export interface PendingReservation {
  dia: string;
  startIndex: number;
  endIndex: number;
  horas: string[];
  editingGroupId?: string; // Si está editando una reserva existente
}

export interface ReservationGroup {
  groupId: string;
  dia: string;
  horas: string[];
  titulo?: string;
  precio?: number;
  descripcion?: string;
  cliente?: string;
  color?: string;
}
