// TASK-20/21/22: Pantalla 3 — Detalle de automatización (HU-03)

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useAutomatizaciones } from '../../hooks/useAutomatizaciones';
import { EstadoBadge } from '../../components/ui/EstadoBadge';
import { HistorialItem } from '../../components/ui/HistorialItem';
import { EmptyState } from '../../components/ui/EmptyState';
import { COLORES_BRAND } from '../../constants/colores';
import { TEXTOS } from '../../constants/textos';

function formatearFecha(iso: string | null): string {
  if (!iso) return TEXTOS.NO_PROGRAMADA;
  return new Date(iso).toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function Campo({ label, valor }: { label: string; valor: string }) {
  return (
    <View style={styles.campo}>
      <Text style={styles.campoLabel}>{label}</Text>
      <Text style={styles.campoValor}>{valor}</Text>
    </View>
  );
}

export default function DetalleScreen() {
  // TASK-20: Leer id de la ruta
  const { id } = useLocalSearchParams<{ id: string }>();
  const { automatizaciones } = useAutomatizaciones();

  const auto = automatizaciones.find((a) => a.id === id);

  // TASK-20: Manejo de id inexistente
  if (!auto) {
    return (
      <View style={styles.errorContenedor}>
        <EmptyState mensaje={TEXTOS.NO_ENCONTRADO} emoji="🔍" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.contenedor}
      showsVerticalScrollIndicator={false}
    >
      {/* TASK-21: Encabezado */}
      <View style={styles.encabezado}>
        <Text style={styles.nombre}>{auto.nombre}</Text>
        <EstadoBadge estado={auto.estado} />
      </View>

      {/* Descripción */}
      {auto.descripcion ? (
        <View style={styles.descripcionBox}>
          <Text style={styles.descripcionTexto}>{auto.descripcion}</Text>
        </View>
      ) : null}

      {/* Campos principales */}
      <View style={styles.seccion}>
        <Text style={styles.seccionLabel}>INFORMACIÓN</Text>
        <View style={styles.card}>
          <Campo label={TEXTOS.FRECUENCIA} valor={auto.frecuencia} />
          <View style={styles.separador} />
          <Campo label={TEXTOS.RESPONSABLE} valor={auto.responsable} />
          <View style={styles.separador} />
          <Campo label={TEXTOS.ULTIMA_EJECUCION} valor={formatearFecha(auto.ultimaEjecucion)} />
          <View style={styles.separador} />
          <Campo label={TEXTOS.PROXIMA_EJECUCION} valor={formatearFecha(auto.proximaEjecucion)} />
          <View style={styles.separador} />
          <Campo label={TEXTOS.FECHA_CREACION} valor={formatearFecha(auto.fechaCreacion)} />
        </View>
      </View>

      {/* Etiquetas */}
      {auto.etiquetas.length > 0 && (
        <View style={styles.seccion}>
          <Text style={styles.seccionLabel}>{TEXTOS.ETIQUETAS}</Text>
          <View style={styles.etiquetasContenedor}>
            {auto.etiquetas.map((tag) => (
              <View key={tag} style={styles.etiqueta}>
                <Text style={styles.etiquetaTexto}># {tag}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* TASK-22: Historial */}
      <View style={styles.seccion}>
        <Text style={styles.seccionLabel}>{TEXTOS.HISTORIAL}</Text>
        {auto.historial.length === 0 ? (
          <Text style={styles.textoVacio}>{TEXTOS.HISTORIAL_VACIO}</Text>
        ) : (
          <View style={styles.card}>
            {auto.historial.map((e, i) => (
              <HistorialItem key={`${e.fecha}-${i}`} ejecucion={e} />
            ))}
          </View>
        )}
      </View>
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
    paddingBottom: 40,
    gap: 20,
  },
  errorContenedor: {
    flex: 1,
    backgroundColor: COLORES_BRAND.fondo,
  },
  encabezado: {
    gap: 12,
  },
  nombre: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORES_BRAND.texto,
    lineHeight: 28,
  },
  descripcionBox: {
    backgroundColor: COLORES_BRAND.fondoCard,
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 3,
    borderLeftColor: COLORES_BRAND.primario,
  },
  descripcionTexto: {
    fontSize: 14,
    color: COLORES_BRAND.textoSecundario,
    lineHeight: 20,
  },
  seccion: {
    gap: 10,
  },
  seccionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORES_BRAND.textoSecundario,
    letterSpacing: 1.2,
  },
  card: {
    backgroundColor: COLORES_BRAND.fondoCard,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORES_BRAND.borde,
  },
  campo: {
    paddingVertical: 6,
    gap: 2,
  },
  campoLabel: {
    fontSize: 11,
    color: COLORES_BRAND.textoSecundario,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  campoValor: {
    fontSize: 15,
    color: COLORES_BRAND.texto,
    fontWeight: '500',
  },
  separador: {
    height: 1,
    backgroundColor: COLORES_BRAND.borde,
    marginVertical: 4,
  },
  etiquetasContenedor: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  etiqueta: {
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
  },
  etiquetaTexto: {
    color: COLORES_BRAND.primario,
    fontSize: 12,
    fontWeight: '600',
  },
  textoVacio: {
    color: COLORES_BRAND.textoSecundario,
    fontSize: 13,
    fontStyle: 'italic',
  },
});
