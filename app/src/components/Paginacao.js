import { View, Text, StyleSheet } from "react-native";

import Botao from "./Botao";
import Texto from "./Texto";

export default function Paginacao({
  pagina,
  totalPaginas,
  aoMudar,
  desabilitado = false,
}) {
  if (totalPaginas <= 1) return null;

  return (
    <View style={styles.linha}>
      <Botao
        texto="Anterior"
        variante="secundario"
        aoPressionar={() => aoMudar(pagina - 1)}
        desabilitado={desabilitado || pagina === 0}
      />
      <Texto style={styles.indicador}>
        Página {pagina + 1} de {totalPaginas}
      </Texto>
      <Botao
        texto="Próxima"
        aoPressionar={() => aoMudar(pagina + 1)}
        desabilitado={desabilitado || pagina >= totalPaginas - 1}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  indicador: {
    fontSize: 13,
    color: "#333",
  },
});
