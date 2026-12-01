import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";

import Texto from "./Texto";
import { FONTE } from "../constants/fontes";
import {
  BRANCO,
  LINHO_SUAVE,
  TEXTO_ESCURO,
  VERDE_ESCURO,
  VERDE_LIMAO,
} from "../constants/cores";

const VARIANTES = {
  principal: { fundo: VERDE_ESCURO, texto: BRANCO },
  secundario: { fundo: LINHO_SUAVE, texto: TEXTO_ESCURO },
  destaque: { fundo: VERDE_LIMAO, texto: TEXTO_ESCURO },
};

export default function Botao({
  texto,
  aoPressionar,
  icone,
  variante = "principal",
  carregando = false,
  desabilitado = false,
  style,
}) {
  const cores = VARIANTES[variante];
  const bloqueado = desabilitado || carregando;

  return (
    <TouchableOpacity
      style={[
        styles.botao,
        { backgroundColor: cores.fundo },
        bloqueado && styles.bloqueado,
        style,
      ]}
      onPress={aoPressionar}
      disabled={bloqueado}
    >
      {carregando ? (
        <ActivityIndicator color={cores.texto} />
      ) : (
        <>
          {icone && <Ionicons name={icone} size={20} color={cores.texto} />}
          <Texto style={[styles.texto, { color: cores.texto }]}>{texto}</Texto>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 46,
    paddingHorizontal: 16,
    borderRadius: 23,
  },
  bloqueado: {
    opacity: 0.6,
  },
  texto: {
    fontSize: 15,
    fontFamily: FONTE.bold,
  },
});
