// TASK-09: Tarjeta de métrica para el Dashboard

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORES_BRAND } from '../../constants/colores';

interface Props {
  label: string;
  valor: number;
  color: string;
  esTotal?: boolean;
}

export function MetricaCard({ label, valor, color, esTotal = false }: Props) {
  return (
    <View style={[
      styles.card,
      esTotal && styles.cardTotal,
      { borderLeftColor: color },
    ]}>
      <Text style={[styles.valor, { color }]}>{valor}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORES_BRAND.fondoCard,
    borderRadius: 14,
    padding: 16,
    borderLeftWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 90,
  },
  cardTotal: {
    flex: 2,
  },
  valor: {
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    color: COLORES_BRAND.textoSecundario,
    fontWeight: '500',
    textAlign: 'center',
  },
});
