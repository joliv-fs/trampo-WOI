import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { VERDE_ESCURO } from "./cores";
import { BRANCO, TEXTO } from "../constants/cores";

export default function Secao({ titulo, icone, children }) {
  return (
    <View style={styles.secao}>
      <View style={styles.titulo}>
        {icone && <Ionicons name={icone} size={20} color={VERDE_ESCURO} />}
        <Text style={styles.tituloTexto}>{titulo}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  secao: {
    backgroundColor: BRANCO,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  titulo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  tituloTexto: {
    fontSize: 17,
    fontWeight: "bold",
    color: TEXTO,
  },
});
