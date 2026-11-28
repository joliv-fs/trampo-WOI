import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { VERDE_ESCURO, FUNDO } from "../../constants/cores";

const aba = (titulo, icone) => ({
  title: titulo,
  tabBarIcon: ({ color, size }) => (
    <Ionicons name={icone} size={size} color={color} />
  ),
});

export default function LayoutAbas() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: VERDE_ESCURO,
        tabBarStyle: { backgroundColor: FUNDO },
      }}
    >
      <Tabs.Screen name="index" options={aba("Início", "home-outline")} />
      <Tabs.Screen name="vitrine" options={aba("Vitrine", "search-outline")} />
      <Tabs.Screen
        name="anunciar"
        options={aba("Anunciar", "add-circle-outline")}
      />
      <Tabs.Screen
        name="sobre"
        options={aba("Sobre", "information-circle-outline")}
      />
      <Tabs.Screen name="perfil" options={aba("Perfil", "person-outline")} />
    </Tabs>
  );
}
