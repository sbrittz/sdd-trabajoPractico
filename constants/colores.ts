// TASK-07: Paleta de colores del sistema

import { EstadoAutomatizacion, ResultadoEjecucion } from '../types/automatizacion';

// Colores de marca
export const COLORES_BRAND = {
  fondo: '#0F172A',
  fondoCard: '#1E293B',
  fondoInput: '#0F172A',
  borde: '#334155',
  texto: '#F1F5F9',
  textoSecundario: '#94A3B8',
  primario: '#38BDF8',
  primarioOscuro: '#0284C7',
};

// Colores por estado de automatización
export const COLORES_ESTADO: Record<EstadoAutomatizacion, string> = {
  'Activa': '#22C55E',
  'Pausada': '#EAB308',
  'Con error': '#EF4444',
  'Inactiva': '#9CA3AF',
};

// Colores de fondo suave por estado (para cards/badges)
export const COLORES_ESTADO_BG: Record<EstadoAutomatizacion, string> = {
  'Activa': 'rgba(34, 197, 94, 0.15)',
  'Pausada': 'rgba(234, 179, 8, 0.15)',
  'Con error': 'rgba(239, 68, 68, 0.15)',
  'Inactiva': 'rgba(156, 163, 175, 0.15)',
};

// Colores por resultado de ejecución
export const COLORES_RESULTADO: Record<ResultadoEjecucion, string> = {
  'OK': '#22C55E',
  'Warning': '#F97316',
  'Error': '#EF4444',
};

// Íconos por resultado (emoji fallback)
export const ICONOS_RESULTADO: Record<ResultadoEjecucion, string> = {
  'OK': '✅',
  'Warning': '⚠️',
  'Error': '❌',
};
