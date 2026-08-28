// TASK-07: Strings de UI centralizados (evita magic strings)

export const TEXTOS = {
  // Títulos de pantallas
  DASHBOARD_TITULO: 'Panel General',
  LISTADO_TITULO: 'Automatizaciones',
  DETALLE_TITULO: 'Detalle',
  FORMULARIO_TITULO: 'Nueva Automatización',

  // Dashboard
  TOTAL_LABEL: 'Total',

  // Listado
  LISTADO_VACIO: 'No hay automatizaciones registradas.\nTocá + para agregar la primera.',
  ULTIMA_EJECUCION: 'Última ejecución',
  SIN_EJECUCION: 'Sin ejecuciones',

  // Detalle
  DESCRIPCION: 'Descripción',
  FRECUENCIA: 'Frecuencia',
  RESPONSABLE: 'Responsable',
  PROXIMA_EJECUCION: 'Próxima ejecución',
  NO_PROGRAMADA: 'No programada',
  SIN_DATO: '—',
  HISTORIAL: 'Historial de Ejecuciones',
  HISTORIAL_VACIO: 'Sin historial de ejecuciones',
  ETIQUETAS: 'Etiquetas',
  FECHA_CREACION: 'Fecha de creación',

  // Formulario
  CAMPO_NOMBRE: 'Nombre *',
  CAMPO_DESCRIPCION: 'Descripción',
  CAMPO_ESTADO: 'Estado inicial *',
  CAMPO_FRECUENCIA: 'Frecuencia *',
  CAMPO_RESPONSABLE: 'Responsable *',
  PLACEHOLDER_NOMBRE: 'Ej: Sincronización de inventario',
  PLACEHOLDER_DESCRIPCION: 'Descripción opcional de la automatización...',
  PLACEHOLDER_FRECUENCIA: 'Ej: Diaria, Semanal, Cada 6 horas',
  PLACEHOLDER_RESPONSABLE: 'Nombre del operador responsable',
  BTN_GUARDAR: 'Guardar',
  BTN_CANCELAR: 'Cancelar',

  // Errores de validación
  ERROR_NOMBRE_REQUERIDO: 'El nombre es requerido',
  ERROR_NOMBRE_LARGO: 'Máximo 80 caracteres',
  ERROR_FRECUENCIA_REQUERIDA: 'La frecuencia es requerida',
  ERROR_RESPONSABLE_REQUERIDO: 'El responsable es requerido',

  // General
  VOLVER: 'Volver',
  NO_ENCONTRADO: 'Automatización no encontrada',
};
