/**
 * Mostra o estado de uma busca: carregando, erro (com botão de nova tentativa) ou o conteúdo.
 * Pensado para ser usado com o hook useCarregar.
 */

import { ActivityIndicator, StyleSheet, View } from "react-native";

import Botao from "./Botao";

import { TEXTO_SUAVE, VERDE_ESCURO } from "../constants/cores";
import Texto from "./Texto";

export default function StatusArea({
  carregando,
  erro,
  aoTentarNovamente,
  children,
}) {
  // Ordem de prioridade: carregando > erro > conteúdo
  if (carregando) {
    return (
      <ActivityIndicator
        size="large"
        color={VERDE_ESCURO}
        style={styles.espaco}
      />
    );
  }
  if (erro) {
    return (
      <View style={[styles.espaco, styles.centro]}>
        <Texto style={styles.mensagem}>{erro}</Texto>
        <Botao
          texto="Tentar novamente"
          aoPressionar={aoTentarNovamente}
          style={styles.botao}
        />
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  espaco: {
    marginTop: 40,
  },
  centro: {
    alignItems: "center",
    paddingHorizontal: 16,
  },
  mensagem: {
    textAlign: "center",
    color: TEXTO_SUAVE,
  },
  botao: {
    marginTop: 16,
  },
});
