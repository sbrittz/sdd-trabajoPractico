// TASK-02: Tab Navigator — 2 tabs: Dashboard y Listado

import { Tabs } from 'expo-router';
import { COLORES_BRAND, COLORES_ESTADO } from '../../constants/colores';
import { Text } from 'react-native';

function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return (
    <Text style={{ fontSize: focused ? 22 : 20, opacity: focused ? 1 : 0.5 }}>
      {emoji}
    </Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: COLORES_BRAND.fondoCard,
          borderTopColor: COLORES_BRAND.borde,
          borderTopWidth: 1,
          paddingBottom: 6,
          height: 60,
        },
        tabBarActiveTintColor: COLORES_BRAND.primario,
        tabBarInactiveTintColor: COLORES_BRAND.textoSecundario,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginBottom: 4 },
        headerStyle: { backgroundColor: COLORES_BRAND.fondo },
        headerTintColor: COLORES_BRAND.texto,
        headerTitleStyle: { fontWeight: '800', fontSize: 18 },
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Panel',
          headerTitle: '⚙️  Monitor de Automatizaciones',
          tabBarIcon: ({ focused }) => <TabIcon emoji="📊" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="listado"
        options={{
          title: 'Listado',
          headerTitle: 'Automatizaciones',
          tabBarIcon: ({ focused }) => <TabIcon emoji="📋" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
