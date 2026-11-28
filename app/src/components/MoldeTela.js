import React from "react";
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VERDE_ESCURO, FUNDO } from "../constants/cores";

export default function MoldeTela({
  children,
  rolavel = false,
  comCabecalho = true,
}) {
  return (
    <SafeAreaView style={styles.tela} edges={comCabecalho ? ["top"] : []}>
      <KeyboardAvoidingView
        style={styles.centro}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {comCabecalho && (
          <View style={styles.cabecalho}>
            <Text style={styles.logo}>Trampô</Text>
            <Text style={styles.slogan}>Chamou, resolveu.</Text>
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: FUNDO,
  },
  cabecalho: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    color: VERDE_ESCURO,
  },
  slogan: {
    fontSize: 13,
    color: "#555",
  },
  conteudo: {
    padding: 16,
  },
});
