import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Texto from "./Texto";
import { FONTE } from "../constants/fontes";
import { FUNDO, VERDE_ESCURO } from "../constants/cores";

export default function MoldeTela({
  children,
  rolavel = false,
  comCabecalho = true,
}) {
  return (
    <SafeAreaView style={styles.tela} edges={comCabecalho ? ["top"] : []}>
      <View style={styles.centro}>
        {comCabecalho && (
          <View style={styles.cabecalho}>
            <Texto style={styles.logo}>Trampô</Texto>
            <Texto style={styles.slogan}>Chamou, resolveu.</Texto>
          </View>
        )}

        {rolavel ? (
          <ScrollView
            contentContainerStyle={styles.conteudo}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: FUNDO,
  },
  centro: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
  },
  cabecalho: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  logo: {
    fontSize: 24,
    color: VERDE_ESCURO,
    fontFamily: FONTE.marca,
  },
  slogan: {
    fontSize: 13,
    color: "#555",
  },
  conteudo: {
    padding: 16,
  },
});
