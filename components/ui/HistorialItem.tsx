// TASK-10: Ítem de historial de ejecución

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EjecucionHistorial } from '../../types/automatizacion';
import { COLORES_RESULTADO, ICONOS_RESULTADO } from '../../constants/colores';
import { COLORES_BRAND } from '../../constants/colores';

interface Props {
  ejecucion: EjecucionHistorial;
}

function formatearFecha(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function HistorialItem({ ejecucion }: Props) {
  const color = COLORES_RESULTADO[ejecucion.resultado];
  const icono = ICONOS_RESULTADO[ejecucion.resultado];

  return (
    <View style={styles.fila}>
      <View style={styles.izquierda}>
        <Text style={styles.icono}>{icono}</Text>
        <View style={[styles.lineaVertical, { backgroundColor: color }]} />
      </View>
      <View style={styles.contenido}>
        <View style={styles.encabezado}>
          <Text style={[styles.resultado, { color }]}>{ejecucion.resultado}</Text>
          <Text style={styles.fecha}>{formatearFecha(ejecucion.fecha)}</Text>
        </View>
        {ejecucion.mensaje ? (
          <Text style={styles.mensaje}>{ejecucion.mensaje}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 10,
  },
  izquierda: {
    alignItems: 'center',
    gap: 4,
  },
  icono: {
    fontSize: 16,
  },
  lineaVertical: {
    width: 2,
    flex: 1,
    borderRadius: 1,
    opacity: 0.3,
  },
  contenido: {
    flex: 1,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORES_BRAND.borde,
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  resultado: {
    fontSize: 13,
    fontWeight: '700',
  },
  fecha: {
    fontSize: 11,
    color: COLORES_BRAND.textoSecundario,
  },
  mensaje: {
    fontSize: 12,
    color: COLORES_BRAND.textoSecundario,
    fontStyle: 'italic',
    marginTop: 2,
  },
});
