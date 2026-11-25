import { useCallback, useState } from "react";

export default function useCarregar(buscar, dependencias) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro("");

    try {
      setDados(await buscar());
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }, dependencias);

  return { dados, setDados, carregando, erro, carregar };
}
