// TASK-02/03: Root layout — Provider global + Stack de expo-router

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AutomatizacionesProvider } from '../context/AutomatizacionesContext';

export default function RootLayout() {
  return (
    <AutomatizacionesProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0F172A' },
          headerTintColor: '#F1F5F9',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#0F172A' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="automatizacion/[id]"
          options={{ title: 'Detalle', headerBackTitle: 'Volver' }}
        />
        <Stack.Screen
          name="automatizacion/nueva"
          options={{ title: 'Nueva Automatización', headerBackTitle: 'Cancelar' }}
        />
      </Stack>
    </AutomatizacionesProvider>
  );
}
