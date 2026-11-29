import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { Caprasimo_400Regular, useFonts } from "@expo-google-fonts/caprasimo";
import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { FONTE } from "../constants/fontes";
import { FUNDO, VERDE_ESCURO } from "../constants/cores";

import { MeuPerfilProvider } from "../context/MeuPerfilContext";

export default function Layout() {
  const [fontesCarregadas, erroFonte] = useFonts({
    Caprasimo_400Regular,
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });
  // console.log("fontes:", fontesCarregadas, erroFonte);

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
