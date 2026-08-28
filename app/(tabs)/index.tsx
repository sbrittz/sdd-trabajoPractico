// TASK-13/14/15: Pantalla 1 — Dashboard (HU-01)

import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAutomatizaciones } from '../../hooks/useAutomatizaciones';
import { MetricaCard } from '../../components/ui/MetricaCard';
import { COLORES_BRAND, COLORES_ESTADO } from '../../constants/colores';
import { EstadoAutomatizacion } from '../../types/automatizacion';

const ESTADOS: EstadoAutomatizacion[] = ['Activa', 'Pausada', 'Con error', 'Inactiva'];

export default function DashboardScreen() {
  const { automatizaciones } = useAutomatizaciones();
  const router = useRouter();

  const metricas = useMemo(() => {
    const conteo: Record<EstadoAutomatizacion, number> = {
      'Activa': 0,
      'Pausada': 0,
      'Con error': 0,
      'Inactiva': 0,
    };
    automatizaciones.forEach((a) => {
      conteo[a.estado]++;
    });
    return conteo;
  }, [automatizaciones]);

  const hayErrores = metricas['Con error'] > 0;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.contenedor}
      showsVerticalScrollIndicator={false}
    >
      {/* Alerta si hay errores */}
      {hayErrores && (
        <View style={styles.alerta}>
          <Text style={styles.alertaIcono}>🚨</Text>
          <Text style={styles.alertaTexto}>
            {metricas['Con error']} automatización{metricas['Con error'] > 1 ? 'es' : ''} con error requiere{metricas['Con error'] > 1 ? 'n' : ''} atención
          </Text>
        </View>
      )}

      {/* Total */}
      <Text style={styles.seccionLabel}>RESUMEN GENERAL</Text>
      <MetricaCard
        label="Total de automatizaciones"
        valor={automatizaciones.length}
        color={COLORES_BRAND.primario}
        esTotal
      />

      {/* Grid de 4 estados */}
      <Text style={styles.seccionLabel}>POR ESTADO</Text>
      <View style={styles.grid}>
        <View style={styles.fila}>
          <MetricaCard label="Activas" valor={metricas['Activa']} color={COLORES_ESTADO['Activa']} />
          <MetricaCard label="Pausadas" valor={metricas['Pausada']} color={COLORES_ESTADO['Pausada']} />
        </View>
        <View style={styles.fila}>
          <MetricaCard label="Con error" valor={metricas['Con error']} color={COLORES_ESTADO['Con error']} />
          <MetricaCard label="Inactivas" valor={metricas['Inactiva']} color={COLORES_ESTADO['Inactiva']} />
        </View>
      </View>

      {/* Acceso rápido al listado — TASK-15 */}
      <TouchableOpacity
        style={styles.botonListado}
        onPress={() => router.push('/listado')}
        activeOpacity={0.8}
      >
        <Text style={styles.botonListadoTexto}>Ver todas las automatizaciones →</Text>
      </TouchableOpacity>

      {/* Pie de info */}
      <Text style={styles.pie}>
        Datos actualizados al {new Date().toLocaleDateString('es-AR', { day: '2-digit', month: 'long', year: 'numeric' })}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: COLORES_BRAND.fondo,
  },
  contenedor: {
    padding: 20,
    gap: 12,
    paddingBottom: 40,
  },
  alerta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    gap: 10,
  },
  alertaIcono: {
    fontSize: 20,
  },
  alertaTexto: {
    color: '#FCA5A5',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  seccionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORES_BRAND.textoSecundario,
    letterSpacing: 1.2,
    marginTop: 8,
  },
  grid: {
    gap: 10,
  },
  fila: {
    flexDirection: 'row',
    gap: 10,
  },
  botonListado: {
    backgroundColor: COLORES_BRAND.fondoCard,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORES_BRAND.primario,
    alignItems: 'center',
    marginTop: 8,
  },
  botonListadoTexto: {
    color: COLORES_BRAND.primario,
    fontSize: 14,
    fontWeight: '700',
  },
  pie: {
    textAlign: 'center',
    color: COLORES_BRAND.textoSecundario,
    fontSize: 11,
    marginTop: 8,
  },
});
