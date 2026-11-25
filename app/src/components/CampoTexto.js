import React from "react";
import { TextInput, StyleSheet } from "react-native";
import CampoGrupo from "./CampoGrupo";
import { ERRO } from "./cores";
import { BRANCO } from "../constants/cores";

export default function CampoTexto({
  rotulo,
  valor,
  erro,
  maxLenght,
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
        value={valor}
        maxLength={maxLength}
        multiline={multilinha}
        placeholderTextColor="#8A8A8A"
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
  },
  multilinha: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  inputErro: {
    borderColor: ERRO,
  },
});
