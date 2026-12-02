import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";

import {
  BRANCO,
  LINHO_SUAVE,
  TEXTO_ESCURO,
  VERDE_ESCURO,
  VERDE_LIMAO,
} from "../constants/cores";
import { FONTE } from "../constants/fontes";
import Texto from "./Texto";

// Cada variante define cor de fundo e de texto; novas variantes entram só aqui
const VARIANTES = {
  principal: { fundo: VERDE_ESCURO, texto: BRANCO },
  secundario: { fundo: LINHO_SUAVE, texto: TEXTO_ESCURO },
  destaque: { fundo: VERDE_LIMAO, texto: TEXTO_ESCURO },
};

/**
 * Botão padrão do app, com ícone opcional.
 */
export default function Botao({
  texto,
  aoPressionar,
  icone,
  variante = "principal",
  carregando = false,
  desabilitado = false,
  style,
}) {
  // Variante desconhecida (ex.: erro de digitação) cai no estilo principal em vez de quebrar o app
  const cores = VARIANTES[variante] ?? VARIANTES.principal;
  // Bloqueado durante o carregamento evita envio duplo (toque repetido)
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
