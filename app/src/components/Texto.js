import { Text, StyleSheet } from "react-native";
import { FONTE } from "../constants/fontes";

export default function Texto({ style, ...resto }) {
  return <Text style={[styles.base, style]} {...resto} />;
}

const styles = StyleSheet.create({
  base: { fontFamily: FONTE.regular },
});
