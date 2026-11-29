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
import { FONTE } from "../../constants/fontes";
import { VERDE_ESCURO, VERDE_LIMAO } from "../../constants/cores";

export default function TelaPerfil({ navigation }) {
  const router = useRouter();
  const { meuId } = useMeuPerfil();

  const {
    dados: perfil,
    setDados: setPerfil,
    carregando,
    erro,
    carregar,
  } = useCarregar(() => buscarProfissionalGestaoPorId(meuId), [meuId]);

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
      setPerfil((anterior) => ({ ...anterior, anuncioAtivo: ativo }));
    } catch (e) {
      aviso("Erro", e.message);
    }
  }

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

  return (
    <MoldeTela rolavel>
      <StatusArea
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
    color: "#333",
    marginBottom: 8,
  },
  texto: {
    fontSize: 14,
    color: "#444",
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
