import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inicio() {
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Bestiário" }} />

    <View style={styles.inicio}>
      <View>
        <Text style={styles.titulo}>Bem-Vindo, Aventureiro!</Text>
      </View>
      <View style={styles.cartao}>
        <Link href="/bestiario" style={styles.link}>
          Abrir o Bestiário
        </Link>
      </View>

    </View>

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#F4E8D0",
    paddingHorizontal: 15,
    justifyContent: "center",
    alignItems: "center",  
  },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#D9DDE3",
  },

  saudacao: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
  },

  subtitulo: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },

  cartao: {
    backgroundColor: "#FBF3E2",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 6,
    justifyContent: "center",
  },

  cartaoTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  detalhe: {
    fontSize: 14,
    color: "#374151",
  },

  link: {
  fontSize: 17,
  fontFamily: "monospace",
  color: "#F4E8D0",
  backgroundColor: "#6B4A2F",
  borderWidth: 2,
  borderRadius: 10,
  paddingVertical: 14,
  paddingHorizontal: 28,
  textAlign: "center",
  },

  inicio: {
    flex: 1,
    gap: 59,
    paddingHorizontal: 50,
    justifyContent: "center"
  },

  titulo: {
    fontSize: 40,
    fontFamily: "monospace",
    color: "#2B1B0E",
    textAlign: "center",
    paddingHorizontal: 8,

  }

});