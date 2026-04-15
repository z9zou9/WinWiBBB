import { Tabs } from "expo-router";
import React from "react";

import { FloatingTabBar } from "@/components/FloatingTabBar";

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        lazy: false,
        unmountOnBlur: false,
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="customers" />
      <Tabs.Screen name="invoices" />
      <Tabs.Screen name="products" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
