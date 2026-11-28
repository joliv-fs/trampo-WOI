import React, { useEffect } from "react";

import MoldeTela from "../components/MoldeTela";
import StatusArea from "../components/StatusArea";
import CardProfissional from "../components/CardProfissional";
import useCarregar from "../hooks/useCarregar";
import { buscarProfissionalPorId } from "../services/api";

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
