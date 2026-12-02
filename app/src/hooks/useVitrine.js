import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

import { listarProfissionais } from "../services/api";

// Menor que o padrão da API (9) para que a lista caiba melhor na tela
const TAMANHO_PAGINA = 5;

/**
 * Busca paginada da vitrine, com debounce nos filtros e recarga silenciosa ao voltar para a aba.
 */
export default function useVitrine({ busca, disponibilidade, especialidade }) {
  const [profissionais, setProfissionais] = useState([]);
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [totalElementos, setTotalElementos] = useState(0);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // só a resposta da busca mais recente atualiza a tela, evita que uma resposta antiga e lenta sobrescreva uma mais nova
  const requisicaoAtual = useRef(0);

  // silencioso = true: atualiza sem trocar a lista pelo spinner (usado ao voltar para a aba)
  async function carregarPagina(numeroPagina, silencioso = false) {
    requisicaoAtual.current += 1;
    const idDestaRequisicao = requisicaoAtual.current;

    if (!silencioso) {
      setCarregando(true);
      setErro("");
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

      // descarta resposta de uma busca antiga
      if (idDestaRequisicao !== requisicaoAtual.current) return;

      setProfissionais(dados.conteudo);
      setPaginaAtual(dados.pagina);
      setTotalPaginas(dados.totalPaginas);
      setTotalElementos(dados.totalElementos);
    } catch {
      // falha numa atualização silenciosa: mantém a lista que já está na tela, sem mostrar erro
      if (!silencioso && idDestaRequisicao === requisicaoAtual.current) {
        setErro("Não foi possível carregar os profissionais.");
      }
    } finally {
      if (!silencioso && idDestaRequisicao === requisicaoAtual.current) {
        setCarregando(false);
      }
    }
  }

  // espera 400 ms sem mudanças antes de buscar, evitando uma requisição por letra digitada; qualquer mudança de filtro volta para a página 0.
  useEffect(() => {
    const temporizador = setTimeout(() => carregarPagina(0), 400);
    return () => clearTimeout(temporizador);
  }, [busca, disponibilidade, especialidade]);

  // Guarda sempre a versão mais recente de "recarregar a página atual", pois o callback do useFocusEffect abaixo não é recriado a cada render
  const recarregarAtual = useRef();
  recarregarAtual.current = () => carregarPagina(paginaAtual, true);

  // evita buscar duas vezes na abertura da tela (o debounce acima já faz a primeira busca)
  const primeiroFoco = useRef(true);

  // ao voltar para a aba, recarrega a página atual refletindo mudanças feitas em outras telas
  useFocusEffect(
    useCallback(() => {
      if (primeiroFoco.current) {
        primeiroFoco.current = false;
        return;
      }
      recarregarAtual.current();
    }, []),
  );

  return {
    profissionais,
    paginaAtual,
    totalPaginas,
    totalElementos,
    carregando,
    erro,
    carregarPagina,
  };
}
