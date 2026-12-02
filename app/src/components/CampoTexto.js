/**
 * Campo de texto com rótulo, contador de caracteres (quando há maxLength) e borda vermelha em caso de erro.
 * Props não listadas (placeholder, keyboardType, onChangeText...) vão direto ao TextInput via `...resto`.
 */

import { StyleSheet, TextInput } from "react-native";

import CampoGrupo from "./CampoGrupo";

import { BRANCO, ERRO, TEXTO_SUAVE } from "../constants/cores";
import { FONTE } from "../constants/fontes";

export default function CampoTexto({
  rotulo,
  valor,
  erro,
  maxLength,
  multilinha = false,
  ...resto
}) {
  return (
    <CampoGrupo
      rotulo={rotulo}
      erro={erro}
      contador={maxLength ? `${valor.length}/${maxLength}` : null}
    >
      <TextInput
        style={[
          styles.input,
          multilinha && styles.multilinha,
          erro && styles.inputErro,
        ]}
        value={valor} // Componente controlado: o valor vive no formulário pai
        maxLength={maxLength}
        multiline={multilinha}
        placeholderTextColor={TEXTO_SUAVE}
        {...resto}
      />
    </CampoGrupo>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: BRANCO,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "transparent",
    fontFamily: FONTE.regular,
  },
  multilinha: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  inputErro: {
    borderColor: ERRO,
  },
});
