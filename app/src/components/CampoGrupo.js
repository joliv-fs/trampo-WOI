import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ERRO } from "../constants/cores";

export default function CampoGrupo({ rotulo, erro, contador, children }) {
  return (
    <View style={styles.grupo}>
      <View style={styles.linhaRotulo}>
        <Text style={styles.rotulo}>{rotulo}</Text>
        {contador ? <Text style={styles.contador}>{contador}</Text> : null}
      </View>

      {children}

      {erro ? <Text>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  grupo: {
    marginBottom: 14,
  },
  linhaRotulo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
  },
  contador: {
    fontSize: 12,
    color: "#888",
  },
  erro: {
    marginTop: 4,
    fontSize: 12,
    color: ERRO,
  },
});
