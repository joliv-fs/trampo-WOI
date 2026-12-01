import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import { FUNDO, VERDE_ESCURO } from "../../constants/cores";
import { FONTE } from "../../constants/fontes";

// Fábrica de opções: evita repetir título e ícone em cada aba
const aba = (titulo, icone) => ({
  title: titulo,
  tabBarIcon: ({ color, size }) => (
    <Ionicons name={icone} size={size} color={color} />
  ),
});

/** Barra de abas inferior. */
export default function LayoutAbas() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: VERDE_ESCURO,
        tabBarStyle: { backgroundColor: FUNDO },
        tabBarLabelStyle: { fontFamily: FONTE.semibold },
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
