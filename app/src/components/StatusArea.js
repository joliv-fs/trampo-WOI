import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import Botao from "./Botao";
import { VERDE_ESCURO } from "../constants/cores";

export default function StatusArea({
  carregando,
  erro,
  aoTentarNovamente,
  children,
}) {
  if (carregando) {
    return (
      <ActivityIndicator
        size="large"
        color={VERDE_ESCURO}
        style={styles.espaco}
      />
    );
  }
  if (erro) {
    return (
      <View style={[styles.espaco, styles.centro]}>
        <Text style={styles.mensagem}>{erro}</Text>
        <Botao
          texto="Tentar novamente"
          aoPressionar={aoTentarNovamente}
          style={styles.botao}
        />
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  espaco: {
    marginTop: 40,
  },
  centro: {
    alignItems: "center",
    paddingHorizontal: 16,
  },
  mensagem: {
    textAlign: "center",
    color: "#888",
  },
  botao: {
    marginTop: 16,
  },
});
