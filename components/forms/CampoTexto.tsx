// TASK-12: Input genérico con label y mensaje de error inline

import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { COLORES_BRAND } from '../../constants/colores';

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

export function CampoTexto({ label, error, style, ...rest }: Props) {
  return (
    <View style={styles.grupo}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          rest.multiline && styles.inputMultiline,
          error ? styles.inputError : null,
          style,
        ]}
        placeholderTextColor={COLORES_BRAND.textoSecundario}
        selectionColor={COLORES_BRAND.primario}
        {...rest}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  grupo: {
    gap: 6,
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORES_BRAND.textoSecundario,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: COLORES_BRAND.fondoInput,
    borderWidth: 1,
    borderColor: COLORES_BRAND.borde,
    borderRadius: 10,
    padding: 14,
    color: COLORES_BRAND.texto,
    fontSize: 15,
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  error: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 2,
  },
});
