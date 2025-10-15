import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarLabel: "Favoritos",
          tabBarIcon: ({ color, size }) => <IconSymbol name="heart" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          tabBarLabel: "Histórico",
          tabBarIcon: ({ color, size }) => <IconSymbol name="time" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="my-list"
        options={{
          tabBarLabel: "Minha Lista",
          tabBarIcon: ({ color, size }) => <IconSymbol name="clipboard" size={size} color={color} />,
          tabBarBadge: 3,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: "Perfil",
          tabBarIcon: ({ color, size }) => <IconSymbol name="person" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
