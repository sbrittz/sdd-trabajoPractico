// TASK-06: Context API global para automatizaciones

import React, { createContext, useState, ReactNode } from 'react';
import { Automatizacion, NuevaAutomatizacionDTO } from '../types/automatizacion';
import { mockAutomatizaciones } from '../data/mockAutomatizaciones';

interface AutomatizacionesContextType {
  automatizaciones: Automatizacion[];
  agregarAutomatizacion: (dto: NuevaAutomatizacionDTO) => void;
}

export const AutomatizacionesContext = createContext<AutomatizacionesContextType>({
  automatizaciones: [],
  agregarAutomatizacion: () => {},
});

export function AutomatizacionesProvider({ children }: { children: ReactNode }) {
  const [automatizaciones, setAutomatizaciones] = useState<Automatizacion[]>(
    // Ordenar por última ejecución descendente (más reciente primero)
    [...mockAutomatizaciones].sort((a, b) => {
      if (!a.ultimaEjecucion) return 1;
      if (!b.ultimaEjecucion) return -1;
      return new Date(b.ultimaEjecucion).getTime() - new Date(a.ultimaEjecucion).getTime();
    })
  );

  const agregarAutomatizacion = (dto: NuevaAutomatizacionDTO) => {
    const nueva: Automatizacion = {
      id: Date.now().toString(),
      nombre: dto.nombre.trim(),
      descripcion: dto.descripcion.trim(),
      estado: dto.estado,
      frecuencia: dto.frecuencia.trim(),
      responsable: dto.responsable.trim(),
      fechaCreacion: new Date().toISOString(),
      ultimaEjecucion: null,
      proximaEjecucion: null,
      etiquetas: [],
      historial: [],
    };

    setAutomatizaciones((prev) => [nueva, ...prev]);
  };

  return (
    <AutomatizacionesContext.Provider value={{ automatizaciones, agregarAutomatizacion }}>
      {children}
    </AutomatizacionesContext.Provider>
  );
}
