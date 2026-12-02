/**
 * Área do profissional: prévia do anúncio, botão para pausar/reativar e edição dos dados.
 * Sem login: o anúncio é identificado pelo ID salvo no aparelho (MeuPerfilContext).
 */

import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import { StyleSheet, Switch, View } from "react-native";

import { useMeuPerfil } from "../../context/MeuPerfilContext";
import useCarregar from "../../hooks/useCarregar";
import {
  alterarAnuncioAtivo,
  atualizarProfissional,
  buscarProfissionalGestaoPorId,
} from "../../services/api";
import { aviso } from "../../utils/aviso";

import Botao from "../../components/Botao";
import CardProfissional from "../../components/CardProfissional";
import FormularioProfissional from "../../components/FormularioProfissional";
import MoldeTela from "../../components/MoldeTela";
import Secao from "../../components/Secao";
import StatusArea from "../../components/StatusArea";

import Texto from "../../components/Texto";
import {
  TEXTO_MEDIO,
  TEXTO_SECUNDARIO,
  VERDE_ESCURO,
  VERDE_LIMAO,
} from "../../constants/cores";
import { FONTE } from "../../constants/fontes";

export default function TelaPerfil() {
  const router = useRouter();
  const { meuId } = useMeuPerfil();

  const {
    dados: perfil,
    setDados: setPerfil,
    carregando,
    erro,
    carregar,
  } = useCarregar(() => buscarProfissionalGestaoPorId(meuId), [meuId]);

  // Recarrega sempre que a aba ganha foco, para refletir mudanças feitas em outras telas
  useFocusEffect(
    useCallback(() => {
      if (meuId) carregar();
    }, [meuId, carregar]),
  );

  async function atualizarAnuncio(dados) {
    const atualizado = await atualizarProfissional(meuId, dados);
    setPerfil(atualizado);
    aviso("Pronto!", "Alterações salvas.");
  }

  async function alternarAnuncio(ativo) {
    try {
      await alterarAnuncioAtivo(meuId, ativo);
      // evita nova requisição só para refletir o interruptor
      setPerfil((anterior) => ({ ...anterior, anuncioAtivo: ativo }));
    } catch (e) {
      aviso("Erro", e.message);
    }
  }

  // Sem meuId: o usuário ainda não anunciou, então mostra o convite para cadastrar
  if (!meuId) {
    return (
      <MoldeTela rolavel>
        <Secao titulo="Você ainda não tem um anúncio" icone="person-outline">
          <Texto style={styles.texto}>
            Crie seu anúncio para aparecer na vitrine e receber contatos.
          </Texto>
          <Botao
            texto="Anunciar agora"
            aoPressionar={() => router.push("/anunciar")}
            style={styles.botao}
          />
        </Secao>
      </MoldeTela>
    );
  }

  // Se o anúncio salvo foi apagado do banco, esquece o ID para voltar ao estado "sem anúncio"
  useCarregar(async () => {
    try {
      return await buscarProfissionalGestaoPorId(meuId);
    } catch (e) {
      if (e.status === 404) await limparId();
      throw e;
    }
  }, [meuId]);

  return (
    <MoldeTela rolavel>
      <StatusArea
        // `carregando && !perfil`: o spinner só aparece na primeira carga; ao voltar para a aba,
        // o conteúdo continua visível enquanto atualiza
        carregando={carregando && !perfil}
        erro={erro}
        aoTentarNovamente={carregar}
      >
        {perfil && (
          <>
            <Texto style={styles.subtitulo}>
              Configure como seu anúncio aparece em nossa vitrine.
            </Texto>
            <CardProfissional profissional={perfil} previa />

            <Secao titulo="Anúncio" icone="eye-outline">
              <View style={styles.linhaSwitch}>
                <Texto style={styles.texto}>
                  {perfil.anuncioAtivo
                    ? "Visível na vitrine"
                    : "Pausado (ninguém te encontra)"}
                </Texto>
                <Switch
                  value={perfil.anuncioAtivo}
                  onValueChange={alternarAnuncio}
                  trackColor={{ true: VERDE_ESCURO }}
                  thumbColor={perfil.anuncioAtivo ? VERDE_LIMAO : undefined}
                />
              </View>
            </Secao>

            <FormularioProfissional
              inicial={perfil}
              textoBotao="Salvar alterações"
              aoEnviar={atualizarAnuncio}
            />
          </>
        )}
      </StatusArea>
    </MoldeTela>
  );
}

const styles = StyleSheet.create({
  subtitulo: {
    fontSize: 13,
    fontFamily: FONTE.semibold,
    color: TEXTO_MEDIO,
    marginBottom: 8,
  },
  texto: {
    fontSize: 14,
    color: TEXTO_SECUNDARIO,
    flex: 1,
  },
  linhaSwitch: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  botao: {
    marginTop: 14,
  },
});
