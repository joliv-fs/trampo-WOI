/** Estrutura comum dos campos: rótulo, contador opcional (ex.: "10/55"), conteúdo e mensagem de erro. */

import { StyleSheet, View } from "react-native";

import { ERRO, TEXTO_SUAVE } from "../constants/cores";
import { FONTE } from "../constants/fontes";
import Texto from "./Texto";

export default function CampoGrupo({ rotulo, erro, contador, children }) {
  return (
    <View style={styles.grupo}>
      <View style={styles.linhaRotulo}>
        <Texto style={styles.rotulo}>{rotulo}</Texto>
        {contador ? <Texto style={styles.contador}>{contador}</Texto> : null}
      </View>

      {children}

      {erro ? <Texto style={styles.erro}>{erro}</Texto> : null}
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
    fontFamily: FONTE.semibold,
    color: "TEXTO_MEDIO",
  },
  contador: {
    fontSize: 12,
    color: TEXTO_SUAVE,
  },
  erro: {
    marginTop: 4,
    fontSize: 12,
    color: ERRO,
  },
});
