// TASK-08: Badge visual para el estado de una automatización

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EstadoAutomatizacion } from '../../types/automatizacion';
import { COLORES_ESTADO, COLORES_ESTADO_BG } from '../../constants/colores';

interface Props {
  estado: EstadoAutomatizacion;
}

export function EstadoBadge({ estado }: Props) {
  return (
    <View style={[styles.badge, { backgroundColor: COLORES_ESTADO_BG[estado] }]}>
      <View style={[styles.dot, { backgroundColor: COLORES_ESTADO[estado] }]} />
      <Text style={[styles.texto, { color: COLORES_ESTADO[estado] }]}>{estado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 6,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  texto: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
