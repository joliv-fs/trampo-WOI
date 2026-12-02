/**
 * Layout raiz: carrega as fontes, disponibiliza o contexto "meu perfil" e define a navegação em pilha.
 * As abas ficam em (tabs); "detalhes" abre por cima, com cabeçalho nativo.
 */

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { Caprasimo_400Regular, useFonts } from "@expo-google-fonts/caprasimo";
import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { FUNDO, VERDE_ESCURO } from "../constants/cores";
import { FONTE } from "../constants/fontes";

import { MeuPerfilProvider } from "../context/MeuPerfilContext";

export default function Layout() {
  const [fontesCarregadas, erroFonte] = useFonts({
    Caprasimo_400Regular,
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  // Segura a renderização até as fontes carregarem (ou falharem), para o texto não trocar de fonte na tela. Se houver erro, o app abre com a fonte do sistema em vez de ficar travado.
  if (!fontesCarregadas && !erroFonte) return null;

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
            headerTitleStyle: { fontFamily: FONTE.bold },
          }}
        />
      </Stack>
    </MeuPerfilProvider>
  );
}
