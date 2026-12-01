import { useCallback, useState } from "react";

/**
 * Hook genérico para carregar dados de forma assíncrona, com estados de carregamento e erro.
 * Não carrega sozinho: a tela decide quando chamar `carregar` (ex.: ao abrir ou ao voltar o foco).
 *
 * @param {Function} buscar função assíncrona que devolve os dados (normalmente uma chamada de api.js)
 * @param {Array} dependencias valores que, ao mudar, recriam `carregar` (ex.: filtros e página)
 * @returns {{dados, setDados, carregando, erro, carregar}}
 *   `setDados` permite atualizar a lista localmente, sem nova requisição
 */
export default function useCarregar(buscar, dependencias) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true); // carregando começa true para a tela não piscar "vazio" antes da primeira busca
  const [erro, setErro] = useState("");

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(""); // Limpa o erro anterior antes de tentar de novo

    try {
      setDados(await buscar());
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false); // garante que o loading termine tanto no sucesso quanto na falha
    }
  }, dependencias);

  return { dados, setDados, carregando, erro, carregar };
}
