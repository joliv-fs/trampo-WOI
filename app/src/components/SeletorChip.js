import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import Chip from "./Chip";
import { ERRO } from "../constants/cores";

export default function Chip({
  opcoes,
  valor,
  aoMudar,
  rolavel = false,
  rotulo,
  erro,
}) {
  const chips = opcoes.map(([valorOpcao, texto]) => (
    <Chip
      key={valorOpcao}
      texto={texto}
      selecionado={valor === valorOpcao}
      aoPressionar={() => aoMudar(valorOpcao)}
    />
  ));

  return (
    <View style={styles.grupo}>
      {rotulo ? <Text style={styles.rotulo}>{rotulo}</Text> : null}

      {rolavel ? (
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.rolavel}
          >
            {chips}
          </ScrollView>
        </View>
      ) : (
        <View style={styles.quebra}>{chips}</View>
      )}

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  grupo: {
    marginBottom: 8,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  rolavel: {
    paddingHorizontal: 16,
  },
  quebra: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  erro: {
    fontSize: 12,
    color: ERRO,
  },
});
