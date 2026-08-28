// TASK-23/24/25/26/27: Pantalla 4 — Formulario de Alta (HU-04)

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Picker } from '@react-native-picker/picker';
import { useAutomatizaciones } from '../../hooks/useAutomatizaciones';
import { CampoTexto } from '../../components/forms/CampoTexto';
import { COLORES_BRAND } from '../../constants/colores';
import { TEXTOS } from '../../constants/textos';
import { EstadoAutomatizacion, NuevaAutomatizacionDTO } from '../../types/automatizacion';

const ESTADOS_VALIDOS: EstadoAutomatizacion[] = ['Activa', 'Pausada', 'Inactiva'];

// TASK-24: Estado inicial del formulario
interface FormState {
  nombre: string;
  descripcion: string;
  estado: EstadoAutomatizacion;
  frecuencia: string;
  responsable: string;
}

// TASK-25: Errores del formulario
interface FormErrors {
  nombre?: string;
  frecuencia?: string;
  responsable?: string;
}

export default function FormularioAltaScreen() {
  const router = useRouter();
  const { agregarAutomatizacion } = useAutomatizaciones();

  // TASK-24: useState por campo
  const [form, setForm] = useState<FormState>({
    nombre: '',
    descripcion: '',
    estado: 'Activa',
    frecuencia: '',
    responsable: '',
  });

  const [errores, setErrores] = useState<FormErrors>({});

  function actualizar(campo: keyof FormState, valor: string) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    // Limpiar error del campo al escribir
    if (errores[campo as keyof FormErrors]) {
      setErrores((prev) => ({ ...prev, [campo]: undefined }));
    }
  }

  // TASK-25: Validación
  function validar(): boolean {
    const nuevosErrores: FormErrors = {};

    if (!form.nombre.trim()) {
      nuevosErrores.nombre = TEXTOS.ERROR_NOMBRE_REQUERIDO;
    } else if (form.nombre.trim().length > 80) {
      nuevosErrores.nombre = TEXTOS.ERROR_NOMBRE_LARGO;
    }

    if (!form.frecuencia.trim()) {
      nuevosErrores.frecuencia = TEXTOS.ERROR_FRECUENCIA_REQUERIDA;
    }

    if (!form.responsable.trim()) {
      nuevosErrores.responsable = TEXTOS.ERROR_RESPONSABLE_REQUERIDO;
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  // TASK-26: Guardar y navegar
  function handleGuardar() {
    if (!validar()) return;

    const dto: NuevaAutomatizacionDTO = {
      nombre: form.nombre,
      descripcion: form.descripcion,
      estado: form.estado,
      frecuencia: form.frecuencia,
      responsable: form.responsable,
    };

    agregarAutomatizacion(dto);
    Alert.alert(
      '¡Guardado! ✅',
      `La automatización "${form.nombre.trim()}" fue registrada exitosamente.`,
      [{ text: 'OK', onPress: () => router.replace('/listado') }]
    );
  }

  // TASK-27: Cancelar
  function handleCancelar() {
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contenedor}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* TASK-23: Campos del formulario */}
        <CampoTexto
          label={TEXTOS.CAMPO_NOMBRE}
          value={form.nombre}
          onChangeText={(v) => actualizar('nombre', v)}
          placeholder={TEXTOS.PLACEHOLDER_NOMBRE}
          maxLength={80}
          error={errores.nombre}
          returnKeyType="next"
        />

        <CampoTexto
          label={TEXTOS.CAMPO_DESCRIPCION}
          value={form.descripcion}
          onChangeText={(v) => actualizar('descripcion', v)}
          placeholder={TEXTOS.PLACEHOLDER_DESCRIPCION}
          maxLength={300}
          multiline
        />

        {/* Selector de estado */}
        <View style={styles.grupoSelector}>
          <Text style={styles.selectorLabel}>{TEXTOS.CAMPO_ESTADO}</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={form.estado}
              onValueChange={(val) => actualizar('estado', val as string)}
              style={styles.picker}
              dropdownIconColor={COLORES_BRAND.textoSecundario}
              itemStyle={{ color: COLORES_BRAND.texto }}
            >
              {ESTADOS_VALIDOS.map((e) => (
                <Picker.Item key={e} label={e} value={e} color={COLORES_BRAND.texto} />
              ))}
            </Picker>
          </View>
        </View>

        <CampoTexto
          label={TEXTOS.CAMPO_FRECUENCIA}
          value={form.frecuencia}
          onChangeText={(v) => actualizar('frecuencia', v)}
          placeholder={TEXTOS.PLACEHOLDER_FRECUENCIA}
          error={errores.frecuencia}
          returnKeyType="next"
        />

        <CampoTexto
          label={TEXTOS.CAMPO_RESPONSABLE}
          value={form.responsable}
          onChangeText={(v) => actualizar('responsable', v)}
          placeholder={TEXTOS.PLACEHOLDER_RESPONSABLE}
          error={errores.responsable}
          returnKeyType="done"
        />

        {/* TASK-26/27: Botones */}
        <View style={styles.botonesContenedor}>
          <TouchableOpacity
            style={styles.botonGuardar}
            onPress={handleGuardar}
            activeOpacity={0.85}
          >
            <Text style={styles.botonGuardarTexto}>✓ {TEXTOS.BTN_GUARDAR}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botonCancelar}
            onPress={handleCancelar}
            activeOpacity={0.7}
          >
            <Text style={styles.botonCancelarTexto}>{TEXTOS.BTN_CANCELAR}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORES_BRAND.fondo,
  },
  scroll: {
    flex: 1,
  },
  contenedor: {
    padding: 20,
    paddingBottom: 50,
  },
  grupoSelector: {
    gap: 6,
    marginBottom: 16,
  },
  selectorLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORES_BRAND.textoSecundario,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  pickerWrapper: {
    backgroundColor: COLORES_BRAND.fondoInput,
    borderWidth: 1,
    borderColor: COLORES_BRAND.borde,
    borderRadius: 10,
    overflow: 'hidden',
  },
  picker: {
    color: COLORES_BRAND.texto,
    backgroundColor: COLORES_BRAND.fondoInput,
  },
  botonesContenedor: {
    gap: 12,
    marginTop: 8,
  },
  botonGuardar: {
    backgroundColor: COLORES_BRAND.primario,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  botonGuardarTexto: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
  },
  botonCancelar: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORES_BRAND.borde,
  },
  botonCancelarTexto: {
    color: COLORES_BRAND.textoSecundario,
    fontSize: 15,
    fontWeight: '600',
  },
});
