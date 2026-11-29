import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import { DISPONIBILIDADES, ESPECIALIDADES } from "../../constants/opcoes";
import { listarProfissionais } from "../../services/api";

import CardProfissional from "../../components/CardProfissional";
import MoldeTela from "../../components/MoldeTela";
import SeletorOpcoes from "../../components/SeletorOpcoes";
import StatusArea from "../../components/StatusArea";

import Texto from "../../components/Texto";
import { FONTE } from "../../constants/fontes";
import { VERDE_ESCURO } from "../../constants/cores";

const TAMANHO_PAGINA = 5;

const FILTRO_DISPONIBILIDADE = [["TODOS", "Todos"], ...DISPONIBILIDADES];
const FILTRO_ESPECIALIDADE = [["TODAS", "Todas"], ...ESPECIALIDADES];

export default function TelaVitrine() {
  const router = useRouter();
  const { especialidade: especialidadeInicial, t } = useLocalSearchParams();

  const [profissionais, setProfissionais] = useState([]);
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [ultimaPagina, setUltimaPagina] = useState(true);
  const [totalElementos, setTotalElementos] = useState(0);

  const [carregando, setCarregando] = useState(true);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [erro, setErro] = useState("");

  const [busca, setBusca] = useState("");
  const [disponibilidade, setDisponibilidade] = useState("TODOS");
  const [especialidade, setEspecialidade] = useState("TODAS");

  const requisicaoAtual = useRef(0);

  useEffect(() => {
    if (especialidadeInicial) {
      setEspecialidade(especialidadeInicial);
    }
  }, [especialidadeInicial, t]);

  async function carregarPagina(numeroPagina) {
    requisicaoAtual.current = requisicaoAtual.current + 1;
    const idDestaRequisicao = requisicaoAtual.current;

    if (numeroPagina === 0) {
      setCarregando(true);
      setErro("");
    } else {
      setCarregandoMais(true);
    }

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

      if (numeroPagina === 0) {
        setProfissionais(dados.conteudo);
      } else {
        setProfissionais((listaAnterior) => [
          ...listaAnterior,
          ...dados.conteudo,
        ]);
      }

      setPaginaAtual(dados.pagina);
      setUltimaPagina(dados.ultima);
      setTotalElementos(dados.totalElementos);
    } catch (e) {
      if (idDestaRequisicao === requisicaoAtual.current && numeroPagina == 0) {
        setErro("Não foi possível carregar os profissionais.");
      }
    } finally {
      if (idDestaRequisicao === requisicaoAtual.current) {
        setCarregando(false);
        setCarregandoMais(false);
      }
    }
  }

  useEffect(() => {
    const temporizador = setTimeout(() => carregarPagina(0), 400);
    return () => clearTimeout(temporizador);
  }, [busca, disponibilidade, especialidade]);

  function carregarProximaPagina() {
    if (!ultimaPagina && !carregando && !carregandoMais) {
      carregarPagina(paginaAtual + 1);
    }
  }

  return (
    <MoldeTela>
      <View style={styles.busca}>
        <Ionicons name="search" size={20} color={VERDE_ESCURO} />
        <TextInput
          style={styles.buscaInput}
          placeholder="Buscar por profissional..."
          placeholderTextColor="#8A8A8A"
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
          contentContainerStyle={styles.lista}
          onEndReached={carregarProximaPagina}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            <Texto style={styles.vazio}>Nenhum profissional encontrado.</Texto>
          }
          ListFooterComponent={
            carregandoMais ? (
              <ActivityIndicator color={VERDE_ESCURO} style={styles.rodape} />
            ) : null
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
    backgroundColor: "#FFFFFF",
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
    color: "#333",
    marginBottom: 8,
  },
  contador: {
    fontSize: 12,
    color: "#888",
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
    color: "#888",
  },
  rodape: {
    marginVertical: 16,
  },
});
