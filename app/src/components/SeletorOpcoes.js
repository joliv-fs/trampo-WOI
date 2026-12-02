import { ScrollView, StyleSheet, View } from "react-native";
import Chip from "./Chip";

/**
 * Conjunto de chips para escolher uma opção.
 * pares [valor, texto], como em constants/opcoes.js; true = uma linha com rolagem horizontal (filtros); alse = chips quebram em várias linhas (formulário)
 */
export default function SeletorOpcoes({
  opcoes,
  valor,
  aoMudar,
  rolavel = false,
  style,
}) {
  const chips = opcoes.map(([valorOpcao, texto]) => (
    <Chip
      key={valorOpcao}
      texto={texto}
      selecionado={valor === valorOpcao}
      aoPressionar={() => aoMudar(valorOpcao)}
    />
  ));

  if (rolavel) {
    return (
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.linha, style]}
        >
          {chips}
        </ScrollView>
      </View>
    );
  }

  return <View style={[styles.linha, styles.quebra, style]}>{chips}</View>;
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: "row",
    gap: 8,
  },
  quebra: {
    flexWrap: "wrap",
  },
});
