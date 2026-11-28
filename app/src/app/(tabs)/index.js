import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import MoldeTela from "../../components/MoldeTela";
import Botao from "../../components/Botao";
import Secao from "../../components/Secao";
import { VERDE_ESCURO, VERDE_LIMAO, ROSA_CLARO } from "../../constants/cores";

const CATEGORIAS = [
  ["ELETRICISTA", "Elétrica", "flash-outline"],
  ["ENCANADOR", "Hidráulica", "water-outline"],
  ["PINTOR", "Pintura", "color-palette-outline"],
  ["PEDREIRO", "Obras", "construct-outline"],
  ["JARDINEIRO", "Jardim", "leaf-outline"],
  ["MONTADOR_DE_MOVEIS", "Móveis", "bed-outline"],
];

const PASSOS = [
  [
    "Escolha o serviço",
    "Busque a categoria ou o tipo de conserto que precisa.",
  ],
  ["Fale direto pelo WhatsApp", "Combine tudo com quem faz."],
  ["Tudo resolvido!", "O profissional vai até você e resolve com agilidade."],
];

export default function TelaInicio() {
  const router = useRouter();

  return (
    <MoldeTela rolavel>
      <View style={styles.hero}>
        <Text style={styles.heroTitulo}>
          A ajuda certa pra sua casa em poucos minutos.
        </Text>
        <Text style={styles.heroTexto}>
          Conectamos você direto com especialistas locais prontos pra resolver
          qualquer trampo.
        </Text>
        <View style={styles.heroBotoes}>
          <Botao
            texto="Achar trampo"
            icone="flash"
            variante="destaque"
            aoPressionar={() => router.push("/vitrine")}
            style={styles.botaoMetade}
          />
          <Botao
            texto="Anunciar"
            icone="add-circle-outline"
            variante="secundario"
            aoPressionar={() => router.push("/anunciar")}
            style={styles.botaoMetade}
          />
        </View>
      </View>

      <Text style={styles.titulo}>Categorias rápidas</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categorias}
      >
        {CATEGORIAS.map(([valor, texto, icone]) => (
          <TouchableOpacity
            key={valor}
            style={styles.categoria}
            onPress={() =>
              router.push({
                pathname: "/vitrine",
                params: { especialidade: valor, t: Date.now() },
              })
            }
          >
            <Ionicons name={icone} size={26} color={VERDE_ESCURO} />
            <Text style={styles.categoriaTexto}>{texto}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Secao titulo="Como o Trampô funciona">
        {PASSOS.map(([titulo, texto], indice) => (
          <View key={titulo} style={styles.passo}>
            <View style={styles.passoNumero}>
              <Text style={styles.passoNumeroTexto}>{indice + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.passoTitulo}>{titulo}</Text>
              <Text style={styles.passoTexto}>{texto}</Text>
            </View>
          </View>
        ))}
      </Secao>

      <Secao titulo="É autônomo ou diarista?">
        <Text style={styles.passoTexto}>
          Receba contatos de clientes hoje mesmo, sem mensalidade.
        </Text>
        <Botao
          texto="Cadastrar grátis"
          aoPressionar={() => router.push("/anunciar")}
          style={styles.botaoCadastro}
        />
      </Secao>
    </MoldeTela>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: VERDE_ESCURO,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  heroTitulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  heroTexto: {
    fontSize: 14,
    color: "#E6F0EC",
    lineHeight: 20,
    marginBottom: 16,
  },
  heroBotoes: {
    flexDirection: "row",
    gap: 8,
  },
  botaoMetade: {
    flex: 1,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F1F1F",
    marginBottom: 12,
  },
  categorias: {
    marginBottom: 24,
    flexGrow: 0,
  },
  categoria: {
    width: 84,
    height: 84,
    marginRight: 10,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  categoriaTexto: {
    fontSize: 12,
    color: "#333",
  },
  passo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  passoNumero: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: VERDE_LIMAO,
    alignItems: "center",
    justifyContent: "center",
  },
  passoNumeroTexto: {
    fontWeight: "bold",
    color: VERDE_ESCURO,
  },
  passoTitulo: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F1F1F",
  },
  passoTexto: {
    fontSize: 13,
    color: "#555",
    lineHeight: 18,
  },
  botaoCadastro: {
    marginTop: 14,
  },
});
