import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import Botao from "../../components/Botao";
import MoldeTela from "../../components/MoldeTela";
import Secao from "../../components/Secao";

import Texto from "../../components/Texto";
import { FONTE } from "../../constants/fontes";
import { VERDE_ESCURO, VERDE_LIMAO } from "../../constants/cores";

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
    "Escolha um serviço",
    "Encontre o serviço que você precisa de forma rápida e prática.",
  ],
  ["Fale direto pelo WhatsApp", "Combine tudo com quem faz."],
  ["Tudo resolvido!", "O profissional vai até você e resolve com agilidade."],
];

export default function TelaInicio() {
  const router = useRouter();

  return (
    <MoldeTela rolavel>
      <View style={styles.hero}>
        <Texto style={styles.heroTitulo}>
          Encontre profissionais confiáveis sem sair de casa.
        </Texto>
        <Texto style={styles.heroTexto}>
          Contrate serviços de manutenção, reformas, montagem e muito mais com
          praticidade e segurança.
        </Texto>
        <View style={styles.heroBotoes}>
          <Botao
            texto="Achar trampo"
            icone="flash"
            variante="destaque"
            aoPressionar={() => router.push("/vitrine")}
            style={styles.botaoMetade}
          />
          <Botao
            texto="Quero trabalhar"
            icone="add-circle-outline"
            variante="secundario"
            aoPressionar={() => router.push("/anunciar")}
            style={styles.botaoMetade}
          />
        </View>
      </View>

      <Texto style={styles.titulo}>Serviços populares</Texto>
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
            <Texto style={styles.categoriaTexto}>{texto}</Texto>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Secao titulo="Como o Trampô funciona?">
        {PASSOS.map(([titulo, texto], indice) => (
          <View key={titulo} style={styles.passo}>
            <View style={styles.passoNumero}>
              <Texto style={styles.passoNumeroTexto}>{indice + 1}</Texto>
            </View>
            <View style={{ flex: 1 }}>
              <Texto style={styles.passoTitulo}>{titulo}</Texto>
              <Texto style={styles.passoTexto}>{texto}</Texto>
            </View>
          </View>
        ))}
      </Secao>

      <Secao titulo="Quer divulgar seu serviço?">
        <Texto style={styles.passoTexto}>
          Receba contatos de clientes hoje mesmo, sem mensalidade.
        </Texto>
        <Botao
          texto="Cadastra-se grátis!"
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
    fontFamily: FONTE.bold,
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
    fontFamily: FONTE.bold,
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
    fontFamily: FONTE.bold,
    color: VERDE_ESCURO,
  },
  passoTitulo: {
    fontSize: 15,
    fontFamily: FONTE.semibold,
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
