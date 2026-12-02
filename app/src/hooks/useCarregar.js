import { useCallback, useState } from "react";

/**
 * Hook genérico para carregar dados de forma assíncrona, com estados de carregamento e erro.
 * Não carrega sozinho: a tela decide quando chamar `carregar` (ex.: ao abrir ou ao voltar o foco).
 */
export default function useCarregar(buscar, dependencias) {
  const [dados, setDados] = useState(null);
  // carregando começa true para a tela não piscar "vazio" antes da primeira busca
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const carregar = useCallback(async () => {
    setCarregando(true);
    // Limpa o erro anterior antes de tentar de novo
    setErro("");

    try {
      setDados(await buscar());
    } catch (e) {
      setErro(e.message);
      // garante que o loading termine tanto no sucesso quanto na falha
    } finally {
      setCarregando(false);
    }
  }, dependencias);

  return { dados, setDados, carregando, erro, carregar };
}
