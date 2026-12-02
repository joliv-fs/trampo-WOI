import { StyleSheet } from "react-native";

import MoldeTela from "../../components/MoldeTela";
import Secao from "../../components/Secao";

import Texto from "../../components/Texto";
import { TEXTO_SECUNDARIO, TEXTO_SUAVE } from "../../constants/cores";

// conteúdo institucional
const TOPICOS = [
  [
    "O que é o Trampô",
    "hammer-outline",
    "O Trampô conecta moradores a profissionais autônomos de reparos e serviços para casa. Você escolhe, chama pelo WhatsApp e combina tudo direto com quem faz.",
  ],
  [
    "Para profissionais",
    "construct-outline",
    "Anunciar é grátis e não há mensalidade. Você pode pausar o anúncio quando quiser, pela tela Perfil.",
  ],
  [
    "Seus dados",
    "shield-checkmark-outline",
    "O telefone informado no anúncio fica visível na vitrine para que os clientes entrem em contato. Seu nome completo não é exibido ao público.",
  ],
];

/** Tela institucional: o que é o Trampô, para quem serve e como os dados são tratados. */
export default function TelaSobre() {
  return (
    <MoldeTela rolavel>
      {TOPICOS.map(([titulo, icone, texto]) => (
        <Secao key={titulo} titulo={titulo} icone={icone}>
          <Texto style={styles.texto}>{texto}</Texto>
        </Secao>
      ))}
      <Texto style={styles.versao}>
        Trampô • versão 1.0 (projeto integrador)
      </Texto>
    </MoldeTela>
  );
}

const styles = StyleSheet.create({
  texto: {
    fontSize: 14,
    color: TEXTO_SECUNDARIO,
    lineHeight: 21,
  },
  versao: {
    textAlign: "center",
    fontSize: 12,
    color: TEXTO_SUAVE,
  },
});
