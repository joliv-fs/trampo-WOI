import React, { useState } from "react";
import { Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import MoldeTela from "../../components/MoldeTela";
import FormularioProfissional from "../../components/FormularioProfissional";
import { cadastrarProfissional } from "../../services/api";
import { useMeuPerfil } from "../../context/MeuPerfilContext";
import { aviso } from "../../utils/aviso";
import { VERDE_LIMAO, VERDE_ESCURO } from "../../constants/cores";

export default function TelaAnunciar() {
  const router = useRouter();
  const { salvarId } = useMeuPerfil();

  const [chave, setChave] = useState(0);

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
      <Text style={styles.selo}>Cadastro rápido e gratuito</Text>
      <Text style={styles.titulo}>Anuncie seu Trampô</Text>
      <Text style={styles.subtitulo}>
        Conecte-se a clientes da sua região em poucos minutos.
      </Text>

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
    fontWeight: "600",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 8,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1F1F1F",
  },
  subtitulo: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
    marginBottom: 20,
  },
});
