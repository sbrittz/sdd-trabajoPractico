// TASK-16/17/18/19: Pantalla 2 — Listado (HU-02)

import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAutomatizaciones } from '../../hooks/useAutomatizaciones';
import { EstadoBadge } from '../../components/ui/EstadoBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import { COLORES_BRAND } from '../../constants/colores';
import { Automatizacion } from '../../types/automatizacion';
import { TEXTOS } from '../../constants/textos';

function formatearFechaCorta(iso: string | null): string {
  if (!iso) return TEXTOS.SIN_EJECUCION;
  const d = new Date(iso);
  return d.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function AutomatizacionCard({ item, onPress }: { item: Automatizacion; onPress: () => void }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.nombre} numberOfLines={1}>{item.nombre}</Text>
        <EstadoBadge estado={item.estado} />
      </View>
      <Text style={styles.responsable}>👤 {item.responsable}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.fecha}>
          🕐 {formatearFechaCorta(item.ultimaEjecucion)}
        </Text>
        <Text style={styles.frecuencia}>{item.frecuencia}</Text>
      </View>
    </Pressable>
  );
}

export default function ListadoScreen() {
  const { automatizaciones } = useAutomatizaciones();
  const router = useRouter();

  return (
    <View style={styles.contenedor}>
      {/* TASK-16: FlatList */}
      <FlatList
        data={automatizaciones}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AutomatizacionCard
            item={item}
            // TASK-17: Navegar al detalle
            onPress={() => router.push(`/automatizacion/${item.id}`)}
          />
        )}
        contentContainerStyle={[
          styles.lista,
          automatizaciones.length === 0 && styles.listaVacia,
        ]}
        // TASK-18: Estado vacío
        ListEmptyComponent={
          <EmptyState mensaje={TEXTOS.LISTADO_VACIO} emoji="🤖" />
        }
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />

      {/* TASK-19: FAB para nueva automatización */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/automatizacion/nueva')}
        activeOpacity={0.85}
      >
        <Text style={styles.fabTexto}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: COLORES_BRAND.fondo,
  },
  lista: {
    padding: 16,
    paddingBottom: 90, // Espacio para el FAB
  },
  listaVacia: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: COLORES_BRAND.fondoCard,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORES_BRAND.borde,
    gap: 10,
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.985 }],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  nombre: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: COLORES_BRAND.texto,
  },
  responsable: {
    fontSize: 12,
    color: COLORES_BRAND.textoSecundario,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fecha: {
    fontSize: 11,
    color: COLORES_BRAND.textoSecundario,
  },
  frecuencia: {
    fontSize: 11,
    color: COLORES_BRAND.primario,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORES_BRAND.primario,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORES_BRAND.primario,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  fabTexto: {
    fontSize: 28,
    color: '#0F172A',
    fontWeight: '900',
    lineHeight: 32,
  },
});
