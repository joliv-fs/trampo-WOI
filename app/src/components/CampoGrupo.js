import { StyleSheet, View } from "react-native";

import Texto from "./Texto";
import { FONTE } from "../constants/fontes";
import { ERRO } from "../constants/cores";

export default function CampoGrupo({ rotulo, erro, contador, children }) {
  return (
    <View style={styles.grupo}>
      <View style={styles.linhaRotulo}>
        <Texto style={styles.rotulo}>{rotulo}</Texto>
        {contador ? <Texto style={styles.contador}>{contador}</Texto> : null}
      </View>

      {children}

      {erro ? <Texto>{erro}</Texto> : null}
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
