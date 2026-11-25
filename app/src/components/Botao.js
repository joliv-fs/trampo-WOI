import React from "react";
import {
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  VERDE_ESCURO,
  VERDE_LIMAO,
  ROSA_CLARO,
  TEXTO_ESCURO,
  BRANCO,
} from "../constants/cores";

const VARIANTES = {
  principal: { fundo: VERDE_ESCURO, texto: BRANCO },
  secundario: { fundo: ROSA_CLARO, texto: TEXTO_ESCURO },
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
          <Text style={[styles.texto, { color: cores.texto }]}>{texto}</Text>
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
    fontWeight: "bold",
  },
});
