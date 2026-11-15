const COR_DISPONIBILIDADE = {
  IMEDIATA: "#2e7d32",
  AGENDAMENTO: "#e8710a",
};

export default function ProfissionalCard({ profissional, onPress }) {
  const cor = COR_DISPONIBILIDADE[profissional.disponibilidade];

  return (
    <Pressable style={styles.card} onPress={() => onPress?.(profissional)}>
      <View style={styles.info}>
        <Text style={styles.titulo}>{profissional.nomeExibicao}</Text>
        <Text style={styles.detalhe}>{profissional.profissaoDescricao}</Text>

        {profissional.resumoProfissional ? (
          <Text style={styles.resumo}>{profissional.resumoProfissional}</Text>
        ) : null}

        <View style={styles.badge}>
          <View style={[styles.dot, { backgroundColor: cor }]}></View>
          <Text style={[styles.badgeTexto, { backgroundColor: cor }]}>
            {profissional.disponibilidadeDescricao}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e5e5",
  },
  info: { gap: 4 },
  titulo: { fontSize: 18, fontWeight: "bold", color: "#333" },
  detalhe: { fontSize: 14, color: "#555" },
  resumo: { fontSize: 13, color: "#555", marginTop: 2 },
  badge: { flexDirection: "row", alignItems: "center", marginTop: 8, gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  badgeTexto: { fontSize: 13, fontWeight: "600" },
});
