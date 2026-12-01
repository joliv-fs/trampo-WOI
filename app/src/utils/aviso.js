import { Alert, Platform } from "react-native";

export function aviso(titulo, mensagem, aoConfirmar) {
  if (Platform.OS === "web") {
    window.alert(`${titulo}\n${mensagem}`);
    if (aoConfirmar) aoConfirmar;
    return;
  }

  Alert.alert(titulo, mensagem, [{ text: "OK", onPress: aoConfirmar }]);
}
