import { Alert, Platform } from "react-native";

/**
 * Exibe um aviso com botão OK, de forma compatível com todas as plataformas.
 * Na web, Alert.alert não funciona; por isso usa window.alert.
 *
 * @param {string} titulo
 * @param {string} mensagem
 * @param {Function} [aoConfirmar] executada depois que o usuário fecha o aviso
 */
export function aviso(titulo, mensagem, aoConfirmar) {
  if (Platform.OS === "web") {
    window.alert(`${titulo}\n${mensagem}`);
    if (aoConfirmar) aoConfirmar();
    return;
  }

  Alert.alert(titulo, mensagem, [{ text: "OK", onPress: aoConfirmar }]);
}
