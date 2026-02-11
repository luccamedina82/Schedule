# Módulo de Calendario (Schedule)

## 📁 Estructura del Proyecto

```
app/schedule/
├── components/           # Componentes reutilizables
│   ├── HourLabel.tsx    # Etiquetas de horas (columna izquierda)
│   ├── ScheduleCell.tsx # Celdas individuales del calendario
│   ├── ScheduleHeader.tsx # Encabezado con días de la semana
│   └── ReservationModal.tsx # Modal de configuración de reservas
├── hooks/               # Custom hooks
│   └── useScheduleSelection.ts # Lógica de selección y reservas
├── types/               # Definiciones de TypeScript
│   └── index.ts        # Interfaces y tipos
├── utils/              # Utilidades y helpers
│   ├── constants.ts    # Constantes (horas, días, labels)
│   └── helpers.ts      # Funciones de utilidad
└── page.tsx            # Componente principal
```

## 🎯 Características

- ✅ Selección por arrastre de múltiples horas o celda individual
- ✅ Modal de configuración con campos personalizables
- ✅ Título, cliente, precio y descripción para cada reserva
- ✅ 6 colores personalizables para las reservas
- ✅ Click para eliminar reservas individuales
- ✅ Botón para limpiar todas las reservas
- ✅ Indicador visual durante la selección
- ✅ Diseño responsivo con scroll horizontal
- ✅ Tooltips informativos

## 🔧 Componentes

### ScheduleCell
Celda individual del calendario que puede estar en 3 estados:
- **Disponible**: Blanco con hover
- **Seleccionando**: Azul degradado
- **Reservado**: Color personalizado con información

**Funcionalidad:**
- Click en celda vacía: Inicia selección
- Arrastre: Selecciona múltiples celdas
- Click en celda con reserva: Elimina la reserva

### ScheduleHeader
Encabezado con los días de la semana en formato completo y abreviado.

### HourLabel
Etiquetas de horas en la columna izquierda con diseño pegajoso (sticky).

### ReservationModal
Modal centrado que aparece al terminar la selección. Incluye:
- **Título**: Nombre de la reserva
- **Cliente**: Persona asignada
- **Precio**: Monto en dólares
- **Descripción**: Características o notas adicionales
- **Color**: 6 opciones visuales (verde, azul, morado, naranja, rosa, rojo)

## 🪝 Hooks

### useScheduleSelection
Hook personalizado que maneja toda la lógica de selección y reservas:

**API del Hook:**
```typescript
const {
  isSelecting,          // boolean - está seleccionando
  selectionStart,       // SelectionState | null - inicio de selección
  selectionEnd,         // number | null - fin de selección
  reservas,            // Reserva[] - lista de bloques
  pendingReservation,  // PendingReservation | null - reserva pendiente (abre modal)
  handleMouseDown,     // (dia, index) => void
  handleMouseEnter,    // (index) => void
  handleMouseUp,       // () => void - crea pendingReservation
  confirmReservation,  // (detalles) => void - confirma y cierra modal
  cancelReservation,   // () => void - cancela y cierra modal
  removeReserva,       // (id) => void
  clearAllReservas     // () => void
} = useScheduleSelection(HOURS);
```

## 🛠️ Utilidades

### helpers.ts
- `isCellInSelection()`: Determina si una celda está en el rango de selección
- `isReservaInRange()`: Verifica si una reserva coincide con día/hora
- ~~`generateReservasFromSelection()`~~ - Removido, ahora se maneja en el hook

### constants.ts
- `HOURS`: Array de horarios (08:00 - 22:00)
- `DAYS`: Días de la semana en inglés
- `DAY_LABELS`: Mapeo de días completos a abreviaturas en español

## 📝 Tipos

```typescript
interface Reserva {
  id: string;
  dia: string;
  hora: string;
  estado: 'bloqueado' | 'disponible' | 'reservado';
  titulo?: string;
  precio?: number;
  descripcion?: string;
  cliente?: string;
  color?: string;
}

interface SelectionState {
  dia: string;
  index: number;
}

interface PendingReservation {
  dia: string;
  startIndex: number;
  endIndex: number;
  horas: string[];
}
```

## 🎨 Estilos y Visual

- Tailwind CSS con gradientes modernos
- Colores personalizables: Emerald, Blue, Purple, Orange, Pink, Red
- Sombras y transiciones suaves
- Modal con backdrop blur
- Diseño adaptable con grid CSS

## 🚀 Flujo de Uso

1. **Seleccionar**: Click o arrastra en celdas vacías
2. **Configurar**: El modal aparece automáticamente
3. **Completar datos**: Título, cliente, precio, descripción, color (todos opcionales)
4. **Confirmar**: Click en "Confirmar Reserva"
5. **Visualizar**: La reserva aparece con el color y datos seleccionados
6. **Eliminar**: Click en cualquier celda de la reserva

## 🔮 Próximas Mejoras Posibles

- [ ] Persistencia de datos (localStorage o backend)
- [ ] Editar reservas existentes (doble click)
- [ ] Vista mensual además de semanal
- [ ] Drag & drop para mover bloques
- [ ] Exportar/importar horarios (JSON, CSV)
- [ ] Modo oscuro
- [ ] Múltiples calendarios (usuarios/recursos)
- [ ] Recurrencia de reservas (semanal, mensual)
- [ ] Notificaciones y recordatorios
- [ ] Búsqueda y filtros por cliente/título

