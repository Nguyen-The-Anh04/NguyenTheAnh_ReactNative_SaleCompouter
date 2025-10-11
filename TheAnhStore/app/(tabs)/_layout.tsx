import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from "@expo/vector-icons";
export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: 'absolute',
          },
          default: {},
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
  name="category"
  options={{
    title: "Danh mục",
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="grid-outline" size={size} color={color} />
    ),
  }}
/>

<Tabs.Screen
  name="cart"
  options={{
    title: "Giỏ hàng",
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="cart-outline" size={size} color={color} />
    ),
  }}
/>
<Tabs.Screen
  name="assistant"
  options={{
    title: "Trợ lý",
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="chatbubbles-outline" color={color} size={size} />
    ),
  }}
/>
<Tabs.Screen
  name="notifications"
  options={{
    title: "Thông báo",
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="notifications-outline" size={size} color={color} />
    ),
  }}
/>



<Tabs.Screen
  name="user"
  options={{
    title: "Tài khoản",
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="person-outline" size={size} color={color} />
    ),
  }}
/>

    </Tabs>
  );
}
