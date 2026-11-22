import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { VERDE_LIMAO, ROSA_CLARO, TEXTO_ESCURO } from "./cores";

export default function ProfissionalCard({ profissional }) {
  function abrirWhatsApp() {
    const mensagem = `Olá, ${profissional.nomeExibicao}! Vi seu anúncio no Trampô e gostaria de solicitar um orçamento.`;
    const url = `https://wa.me/55${profissional.contato}?text=${encodeURIComponent(mensagem)}`;
    Linking.openURL(url);
  }

  const imediata = profissional.disponibilidade === "IMEDIATA";

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardNome}>{profissional.nomeExibicao}</Text>
          <Text style={styles.cardEspecialidade}>
            {profissional.profissaoDescricao}
          </Text>
        </View>

        <View
          style={[
            styles.etiqueta,
            imediata ? styles.etiquetaImediata : styles.etiquetaAgendamento,
          ]}
        >
          <Text style={styles.etiquetaTexto}>
            {profissional.disponibilidadeDescricao}
          </Text>
        </View>
      </View>

      <Text style={styles.cardDescricao} numberOfLines={2}>
        {profissional.resumoProfissional}
      </Text>

      <TouchableOpacity style={styles.botaoWhatsApp} onPress={abrirWhatsApp}>
        <Ionicons name="logo-whatsapp" size={20} color={TEXTO_ESCURO} />
        <Text style={styles.botaoWhatsAppTexto}>WhatsApp</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  cardTopo: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  cardNome: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1F1F1F",
  },
  cardEspecialidade: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
  cardDescricao: {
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
  etiquetaImediata: {
    backgroundColor: VERDE_LIMAO,
  },
  etiquetaAgendamento: {
    backgroundColor: "#F8E3DA",
  },
  etiquetaTexto: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1F3D34",
  },
  botaoWhatsApp: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: VERDE_LIMAO,
    height: 46,
    borderRadius: 23,
  },
  botaoWhatsAppTexto: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: "bold",
    color: "#1F3D34",
  },
});
