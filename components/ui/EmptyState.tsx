// TASK-11: Pantalla de estado vacío reutilizable

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORES_BRAND } from '../../constants/colores';

interface Props {
  mensaje: string;
  emoji?: string;
}

export function EmptyState({ mensaje, emoji = '🤖' }: Props) {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.mensaje}>{mensaje}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
    gap: 16,
  },
  emoji: {
    fontSize: 52,
  },
  mensaje: {
    fontSize: 15,
    color: COLORES_BRAND.textoSecundario,
    textAlign: 'center',
    lineHeight: 22,
  },
});
