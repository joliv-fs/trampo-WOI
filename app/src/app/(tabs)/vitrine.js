/**
 * Lista pública de anúncios com busca por nome, filtros e paginação.
 * Também recebe, por parâmetro de rota, uma especialidade vinda dos atalhos da home.
 */

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { FlatList, StyleSheet, TextInput, View } from "react-native";

import { DISPONIBILIDADES, ESPECIALIDADES } from "../../constants/opcoes";
import { listarProfissionais } from "../../services/api";

import CardProfissional from "../../components/CardProfissional";
import MoldeTela from "../../components/MoldeTela";
import Paginacao from "../../components/Paginacao";
import SeletorOpcoes from "../../components/SeletorOpcoes";
import StatusArea from "../../components/StatusArea";

import Texto from "../../components/Texto";
import {
  BRANCO,
  TEXTO_MEDIO,
  TEXTO_SUAVE,
  VERDE_ESCURO,
} from "../../constants/cores";
import { FONTE } from "../../constants/fontes";

// Menor que o padrão da API (9) para que a lista caiba melhor na tela
const TAMANHO_PAGINA = 5;

// "TODOS"/"TODAS" só existem no app: representam "sem filtro" e nunca são enviados à API
const FILTRO_DISPONIBILIDADE = [["TODOS", "Todos"], ...DISPONIBILIDADES];
const FILTRO_ESPECIALIDADE = [["TODAS", "Todas"], ...ESPECIALIDADES];

export default function TelaVitrine() {
  const router = useRouter();
  const { especialidade: especialidadeInicial, t } = useLocalSearchParams();

  const [profissionais, setProfissionais] = useState([]);
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [totalElementos, setTotalElementos] = useState(0);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [busca, setBusca] = useState("");
  const [disponibilidade, setDisponibilidade] = useState("TODOS");
  const [especialidade, setEspecialidade] = useState("TODAS");

  // Contador de requisições: só a resposta da busca mais recente atualiza a tela.
  // Evita que uma resposta antiga e lenta sobrescreva uma mais nova (ex.: digitação rápida)
  const requisicaoAtual = useRef(0);

  // Aplica a categoria vinda da home. `t` está nas dependências para reagir a toques repetidos
  useEffect(() => {
    if (especialidadeInicial) {
      setEspecialidade(especialidadeInicial);
    }
  }, [especialidadeInicial, t]);

  async function carregarPagina(numeroPagina) {
    requisicaoAtual.current = requisicaoAtual.current + 1;
    const idDestaRequisicao = requisicaoAtual.current;

    setCarregando(true);
    setErro("");

    try {
      const dados = await listarProfissionais({
        page: numeroPagina,
        size: TAMANHO_PAGINA,
        nomeExibicao: busca.trim(),
        especialidade: especialidade !== "TODAS" ? especialidade : undefined,
        disponibilidade:
          disponibilidade !== "TODOS" ? disponibilidade : undefined,
      });

      if (idDestaRequisicao !== requisicaoAtual.current) return;

      setProfissionais(dados.conteudo);
      setPaginaAtual(dados.pagina);
      setTotalPaginas(dados.totalPaginas);
      setTotalElementos(dados.totalElementos);
    } catch {
      if (idDestaRequisicao === requisicaoAtual.current) {
        setErro("Não foi possível carregar os profissionais.");
      }
    } finally {
      if (idDestaRequisicao === requisicaoAtual.current) {
        setCarregando(false);
      }
    }
  }

  // Debounce: espera 400 ms sem mudanças antes de buscar, evitando uma requisição por letra digitada.
  // Qualquer mudança de filtro volta para a página 0.
  useEffect(() => {
    const temporizador = setTimeout(() => carregarPagina(0), 400);
    return () => clearTimeout(temporizador);
  }, [busca, disponibilidade, especialidade]);

  return (
    // Sem rolagem no MoldeTela: a FlatList cuida da própria rolagem (e a paginação fica no rodapé dela)
    <MoldeTela>
      <View style={styles.busca}>
        <Ionicons name="search" size={20} color={VERDE_ESCURO} />
        <TextInput
          style={styles.buscaInput}
          placeholder="Buscar por profissional..."
          placeholderTextColor={TEXTO_SUAVE}
          value={busca}
          onChangeText={setBusca}
        />
      </View>

      <View style={styles.linhaTitulo}>
        <Texto style={styles.tituloFiltro}>Disponibilidade</Texto>
        {!carregando && !erro && (
          <Texto style={styles.contador}>{totalElementos} encontrados</Texto>
        )}
      </View>
      <SeletorOpcoes
        opcoes={FILTRO_DISPONIBILIDADE}
        valor={disponibilidade}
        aoMudar={setDisponibilidade}
        style={styles.chips}
      />

      <Texto style={[styles.tituloFiltro, styles.margemLateral]}>
        Especialidade
      </Texto>
      <SeletorOpcoes
        opcoes={FILTRO_ESPECIALIDADE}
        valor={especialidade}
        aoMudar={setEspecialidade}
        rolavel
        style={styles.chips}
      />

      <StatusArea
        carregando={carregando}
        erro={erro}
        aoTentarNovamente={() => carregarPagina(0)}
      >
        <FlatList
          data={profissionais}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <CardProfissional
              profissional={item}
              aoVerDetalhes={() =>
                router.push({ pathname: "/detalhes", params: { id: item.id } })
              }
            />
          )}
          style={styles.flatlist}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <Texto style={styles.vazio}>Nenhum profissional encontrado.</Texto>
          }
          ListFooterComponent={
            <Paginacao
              pagina={paginaAtual}
              totalPaginas={totalPaginas}
              aoMudar={carregarPagina}
            />
          }
        />
      </StatusArea>
    </MoldeTela>
  );
}

const styles = StyleSheet.create({
  busca: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRANCO,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    height: 48,
    borderRadius: 24,
    marginBottom: 16,
  },
  buscaInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    fontFamily: FONTE.regular,
  },
  margemLateral: {
    marginHorizontal: 16,
  },
  linhaTitulo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
  },
  tituloFiltro: {
    fontSize: 13,
    fontFamily: FONTE.semibold,
    color: TEXTO_MEDIO,
    marginBottom: 8,
  },
  contador: {
    fontSize: 12,
    color: TEXTO_SUAVE,
  },
  chips: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  lista: {
    padding: 16,
  },
  vazio: {
    textAlign: "center",
    marginTop: 32,
    color: TEXTO_SUAVE,
  },
});
