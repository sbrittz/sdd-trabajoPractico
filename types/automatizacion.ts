// TASK-04: Interfaces TypeScript para Monitor de Automatizaciones

export type EstadoAutomatizacion = 'Activa' | 'Pausada' | 'Con error' | 'Inactiva';
export type ResultadoEjecucion = 'OK' | 'Error' | 'Warning';

export interface EjecucionHistorial {
  fecha: string;         // ISO 8601
  resultado: ResultadoEjecucion;
  mensaje?: string;
}

export interface Automatizacion {
  id: string;
  nombre: string;
  descripcion: string;
  estado: EstadoAutomatizacion;
  frecuencia: string;
  responsable: string;
  fechaCreacion: string;         // ISO 8601
  ultimaEjecucion: string | null;
  proximaEjecucion: string | null;
  etiquetas: string[];
  historial: EjecucionHistorial[];
}

// DTO para el formulario de alta
export interface NuevaAutomatizacionDTO {
  nombre: string;
  descripcion: string;
  estado: EstadoAutomatizacion;
  frecuencia: string;
  responsable: string;
}
