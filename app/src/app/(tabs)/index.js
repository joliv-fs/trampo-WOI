import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import Botao from "../../components/Botao";
import MoldeTela from "../../components/MoldeTela";
import Secao from "../../components/Secao";

import Texto from "../../components/Texto";
import {
  BRANCO,
  TEXTO,
  TEXTO_MEDIO,
  TEXTO_SECUNDARIO,
  VERDE_ESCURO,
  VERDE_LIMAO,
} from "../../constants/cores";
import { FONTE } from "../../constants/fontes";

// Atalhos da home: [valor do enum Especialidade, rótulo curto, ícone Ionicons].
const CATEGORIAS = [
  ["ELETRICISTA", "Elétrica", "flash-outline"],
  ["ENCANADOR", "Hidráulica", "water-outline"],
  ["PINTOR", "Pintura", "color-palette-outline"],
  ["PEDREIRO", "Obras", "construct-outline"],
  ["JARDINEIRO", "Jardim", "leaf-outline"],
  ["MONTADOR_DE_MOVEIS", "Móveis", "bed-outline"],
];

// [título, descrição] de cada passo de "Como funciona"
const PASSOS = [
  [
    "Escolha um serviço",
    "Encontre o serviço que você precisa de forma rápida e prática.",
  ],
  ["Fale direto pelo WhatsApp", "Combine tudo com quem faz."],
  ["Tudo resolvido!", "O profissional vai até você e resolve com agilidade."],
];

/** Tela inicial: apresentação do app, atalhos por categoria e explicação de como funciona. */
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
                // "t: Date.now()" muda a cada toque, para a vitrine reaplicar o filtro mesmo quando o usuário escolhe a mesma categoria duas vezes (as abas continuam montadas)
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
          texto="Cadastre-se grátis!"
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
    color: BRANCO,
    marginBottom: 8,
  },
  heroTexto: {
    fontSize: 14,
    color: BRANCO,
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
    color: TEXTO,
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
    backgroundColor: BRANCO,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  categoriaTexto: {
    fontSize: 12,
    color: TEXTO_MEDIO,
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
    color: TEXTO,
  },
  passoTexto: {
    fontSize: 13,
    color: TEXTO_SECUNDARIO,
    lineHeight: 18,
  },
  botaoCadastro: {
    marginTop: 14,
  },
});
