import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { MeuPerfilProvider } from "../context/MeuPerfilContext";
import { VERDE_ESCURO, FUNDO } from "../constants/cores";

export default function Layout() {
  return (
    <MeuPerfilProvider>
      <StatusBar style="dark" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="detalhes"
          options={{
            title: "Detalhes",
            headerTintColor: VERDE_ESCURO,
            headerStyle: { backgroundColor: FUNDO },
          }}
        />
      </Stack>
    </MeuPerfilProvider>
  );
}
