// TASK-06: Custom hook para consumir el contexto de automatizaciones

import { useContext } from 'react';
import { AutomatizacionesContext } from '../context/AutomatizacionesContext';

export function useAutomatizaciones() {
  const ctx = useContext(AutomatizacionesContext);
  if (!ctx) {
    throw new Error('useAutomatizaciones debe usarse dentro de AutomatizacionesProvider');
  }
  return ctx;
}
