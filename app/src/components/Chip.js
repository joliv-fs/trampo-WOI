/** Botão em formato de pílula, usado em seletores e filtros. `selecionado` destaca a opção ativa. */

import { StyleSheet, TouchableOpacity } from "react-native";

import { BRANCO, LINHO_SUAVE, VERDE_ESCURO } from "../constants/cores";
import { FONTE } from "../constants/fontes";
import Texto from "./Texto";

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
    color: "TEXTO_MEDIO",
  },
  chipTextoSelecionado: {
    color: BRANCO,
    fontFamily: FONTE.semibold,
  },
});
