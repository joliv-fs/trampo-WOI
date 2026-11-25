import { Linking, Alert } from "react-native";

export function abrirWhatsApp(profissional) {
  const mensagem = `Olá, ${profissional.nomeExibicao}! Vi seu anúncio no Trampô e gostaria de solicitar um orçamento.`;
  const url = `https://wa.me/55${profissional.contato}?text=${encodeURIComponent(mensagem)}`;
  Linking.openURL(url).catch(() =>
    Alert.alert("Ops", "Não foi possível te redirecionar ao WhatsApp."),
  );
}
