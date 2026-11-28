import React, { useCallback } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";

import MoldeTela from "../../components/MoldeTela";
import Secao from "../../components/Secao";
import Botao from "../../components/Botao";
import StatusArea from "../../components/StatusArea";
import CardProfissional from "../../components/CardProfissional";
import FormularioProfissional from "../../components/FormularioProfissional";
import useCarregar from "../../hooks/useCarregar";
import {
  buscarProfissionalGestaoPorId,
  atualizarProfissional,
  alterarAnuncioAtivo,
} from "../../services/api";
import { useMeuPerfil } from "../../context/MeuPerfilContext";
import { aviso } from "../../utils/aviso";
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
          <Text style={styles.texto}>
            Crie seu anúncio para aparecer na vitrine e receber contatos.
          </Text>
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
    <MoldeTela roalvel>
      <StatusArea
        carregando={carregando && !perfil}
        erro={erro}
        aoTentarNovamente={carregar}
      >
        {perfil && (
          <>
            <Text style={styles.subtitulo}>Prévia na vitrine</Text>
            <CardProfissional profissional={perfil} previa />

            <Secao titulo="Anúncio" icone="eye-outline">
              <View style={styles.linhaSwitch}>
                <Text style={styles.texto}>
                  {perfil.anuncioAtivo
                    ? "Visível na vitrine"
                    : "Pausado (ninguém te encontra)"}
                </Text>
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
    fontWeight: "600",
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
