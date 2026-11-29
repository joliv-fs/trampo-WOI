import { StyleSheet, View } from "react-native";

import Botao from "./Botao";
import { abrirWhatsApp } from "../utils/whatsapp";

import Texto from "./Texto";
import { FONTE } from "../constants/fontes";
import {
  BRANCO,
  LINHO_SUAVE,
  TEXTO,
  TEXTO_ESCURO,
  VERDE_LIMAO,
} from "../constants/cores";

export default function CardProfissional({
  profissional,
  aoVerDetalhes,
  previa = false,
  resumoCompleto = false,
}) {
  const imediata = profissional.disponibilidade === "IMEDIATA";

  return (
    <View style={styles.card}>
      <View style={styles.topo}>
        <View style={{ flex: 1 }}>
          <Texto style={styles.nome}>{profissional.nomeExibicao}</Texto>
          <Texto style={styles.especialidade}>
            {profissional.especialidadeDescricao}
          </Texto>
        </View>

        <View
          style={[
            styles.etiqueta,
            { backgroundColor: imediata ? VERDE_LIMAO : LINHO_SUAVE },
          ]}
        >
          <Texto style={styles.etiquetaTexto}>
            {imediata ? "Imediata" : "Agendamento"}
          </Texto>
        </View>
      </View>

      <Texto
        style={styles.descricao}
        numberOfLines={resumoCompleto ? undefined : 2}
      >
        {profissional.resumoProfissional}
      </Texto>

      {!previa && (
        <View style={styles.botoes}>
          {aoVerDetalhes && (
            <Botao
              texto="Detalhes"
              icone="information-circle-outline"
              variante="secundario"
              aoPressionar={aoVerDetalhes}
              style={styles.botaoMetade}
            />
          )}
          <Botao
            texto="WhatsApp"
            icone="logo-whatsapp"
            variante="destaque"
            aoPressionar={() => abrirWhatsApp(profissional)}
            style={styles.botaoMetade}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: BRANCO,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  topo: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  nome: {
    fontSize: 17,
    fontFamily: FONTE.bold,
    color: TEXTO,
  },
  especialidade: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
  descricao: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
    marginBottom: 14,
  },
  etiqueta: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  etiquetaTexto: {
    fontSize: 12,
    fontFamily: FONTE.semibold,
    color: TEXTO_ESCURO,
  },
  botoes: {
    flexDirection: "row",
    gap: 8,
  },
  botaoMetade: {
    flex: 1,
  },
});
