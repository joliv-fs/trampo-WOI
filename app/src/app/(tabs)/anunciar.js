/** Tela de cadastro. Após criar o anúncio, guarda o ID no aparelho e leva o usuário ao Perfil. */

import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet } from "react-native";

import { useMeuPerfil } from "../../context/MeuPerfilContext";
import { cadastrarProfissional } from "../../services/api";
import { aviso } from "../../utils/aviso";

import FormularioProfissional from "../../components/FormularioProfissional";
import MoldeTela from "../../components/MoldeTela";

import Texto from "../../components/Texto";
import {
  TEXTO,
  TEXTO_SECUNDARIO,
  VERDE_ESCURO,
  VERDE_LIMAO,
} from "../../constants/cores";
import { FONTE } from "../../constants/fontes";

export default function TelaAnunciar() {
  const router = useRouter();
  const { salvarId } = useMeuPerfil();

  // Mudar a `key` recria o formulário e limpa os campos após o cadastro
  const [chave, setChave] = useState(0);

  // Se der erro, a exceção sobe para o formulário, que mostra a mensagem.
  async function cadastrar(dados) {
    const criado = await cadastrarProfissional(dados);
    await salvarId(criado.id);

    setChave((c) => c + 1);
    aviso(
      "Anúncio criado!",
      "Seu anúncio já está disponível na vitrine do Trampô!",
      () => router.push("/perfil"),
    );
  }

  return (
    <MoldeTela rolavel>
      <Texto style={styles.selo}>Cadastro rápido e gratuito</Texto>
      <Texto style={styles.titulo}>Anuncie seu Trampô</Texto>
      <Texto style={styles.subtitulo}>
        Conecte-se a clientes da sua região em poucos minutos.
      </Texto>

      <FormularioProfissional
        key={chave}
        textoBotao="Criar anúncio"
        aoEnviar={cadastrar}
      />
    </MoldeTela>
  );
}

const styles = StyleSheet.create({
  selo: {
    alignSelf: "flex-start",
    backgroundColor: VERDE_LIMAO,
    color: VERDE_ESCURO,
    fontSize: 12,
    fontFamily: FONTE.semibold,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 8,
  },
  titulo: {
    fontSize: 26,
    fontFamily: FONTE.bold,
    color: TEXTO,
  },
  subtitulo: {
    fontSize: 14,
    color: TEXTO_SECUNDARIO,
    marginTop: 4,
    marginBottom: 20,
  },
});
