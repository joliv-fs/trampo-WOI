/** Cartão branco com título e ícone opcional, usado para agrupar campos de um formulário. */

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

import { BRANCO, TEXTO, VERDE_ESCURO } from "../constants/cores";
import { FONTE } from "../constants/fontes";
import Texto from "./Texto";

export default function Secao({ titulo, icone, children }) {
  return (
    <View style={styles.secao}>
      <View style={styles.titulo}>
        {icone && <Ionicons name={icone} size={20} color={VERDE_ESCURO} />}
        <Texto style={styles.tituloTexto}>{titulo}</Texto>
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
    fontFamily: FONTE.bold,
    color: TEXTO,
  },
});
