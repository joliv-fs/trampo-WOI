// import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { VERDE_ESCURO } from "./cores";

export default function Chip({ texto, selecionado, aoPressionar }) {
  return (
    <TouchableOpacity
      style={[styles.chip, selecionado && styles.chipSelecionado]}
      onPress={aoPressionar}
    >
      <Text
        style={[styles.chipTexto, selecionado && styles.chipTextoSelecionado]}
      >
        {texto}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: "#F8E3DA",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
  },
  chipSelecionado: {
    backgroundColor: VERDE_ESCURO,
  },
  chipTexto: {
    fontSize: 13,
    color: "#333",
  },
  chipTextoSelecionado: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
