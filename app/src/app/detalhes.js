import { useEffect } from "react";
import { useLocalSearchParams } from "expo-router";

import useCarregar from "../hooks/useCarregar";
import MoldeTela from "../components/MoldeTela";
import StatusArea from "../components/StatusArea";
import CardProfissional from "../components/CardProfissional";

import { buscarProfissionalPorId } from "../services/api";

/** Detalhes de um anúncio, com resumo completo. O ID chega pela rota (/detalhes?id=...). */
export default function TelaDetalhes() {
  const { id } = useLocalSearchParams();

  const {
    dados: profissional,
    carregando,
    erro,
    carregar,
  } = useCarregar(() => buscarProfissionalPorId(id), [id]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return (
    // Sem cabeçalho do MoldeTela pois o título "Detalhes" já vem do Stack (ver app/_layout.js)
    <MoldeTela rolavel comCabecalho={false}>
      <StatusArea
        carregando={carregando}
        erro={erro}
        aoTentarNovamente={carregar}
      >
        {profissional && (
          <CardProfissional profissional={profissional} resumoCompleto />
        )}
      </StatusArea>
    </MoldeTela>
  );
}
