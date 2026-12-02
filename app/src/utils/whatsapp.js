import { Linking } from "react-native";
import { aviso } from "./aviso";

/**
 * Abre uma conversa no WhatsApp com mensagem pré-preenchida para o profissional.
 * O prefixo 55 (Brasil) é adicionado aqui porque o contato é salvo só com DDD + número.
 */
export function abrirWhatsApp(profissional) {
  const mensagem = `Olá, ${profissional.nomeExibicao}! Vi seu anúncio no Trampô e gostaria de solicitar um orçamento.`;

  // encodeURIComponent: garante que acentos, espaços e "!" não quebrem a URL
  const url = `https://wa.me/55${profissional.contato}?text=${encodeURIComponent(mensagem)}`;

  Linking.openURL(url).catch(() =>
    aviso("Ops", "Não foi possível te redirecionar ao WhatsApp."),
  );
}
