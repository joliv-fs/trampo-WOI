/**
 * Estrutura padrão de toda tela: área segura, cabeçalho com a marca e conteúdo.
 */

import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FUNDO, TEXTO_SECUNDARIO, VERDE_ESCURO } from "../constants/cores";
import { FONTE } from "../constants/fontes";
import Texto from "./Texto";

export default function MoldeTela({
  children,
  rolavel = false,
  comCabecalho = true,
}) {
  return (
    // Sem cabeçalho, a tela cuida da própria margem superior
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
            keyboardShouldPersistTaps="handled" // "handled": o primeiro toque num botão funciona mesmo com o teclado aberto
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
  // maxWidth + alignSelf: na web o conteúdo fica centralizado, com largura de celular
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
    color: TEXTO_SECUNDARIO,
  },
  conteudo: {
    padding: 16,
  },
});
