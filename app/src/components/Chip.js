import { StyleSheet, TouchableOpacity } from "react-native";

import Texto from "./Texto";
import { FONTE } from "../constants/fontes";
import { BRANCO, LINHO_SUAVE, VERDE_ESCURO } from "../constants/cores";

export default function Chip({ texto, selecionado, aoPressionar }) {
  return (
    <TouchableOpacity
      style={[styles.chip, selecionado && styles.chipSelecionado]}
      onPress={aoPressionar}
    >
      <Texto
        style={[styles.chipTexto, selecionado && styles.chipTextoSelecionado]}
      >
        {texto}
      </Texto>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: LINHO_SUAVE,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  chipSelecionado: {
    backgroundColor: VERDE_ESCURO,
  },
  chipTexto: {
    fontSize: 13,
    color: "#333",
  },
  chipTextoSelecionado: {
    color: BRANCO,
    fontFamily: FONTE.semibold,
  },
});
