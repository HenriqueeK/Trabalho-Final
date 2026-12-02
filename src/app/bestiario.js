import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {StyleSheet,Text, View, Button, FlatList, TextInput, Alert} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack } from "expo-router";

const API_URL = "https://6b0bb2a24c1437f1e5144841.mockapi.io/criaturas";

export default function Criatura() {
  const [criaturas, setCriaturas] = useState([]);
  const [nome, setNome] = useState("");
  const [habitat, setHabitat] = useState("");
  const [perigo, setPerigo] = useState(0);
  const [poder, setPoder] = useState("");
  const [idEditando, setIdEditando] = useState(0);

  async function buscarCriatura() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setCriaturas(dados);
  }

  async function salvarCriatura() {
    if (nome.trim() === "") {
      Alert.alert("Atenção", "Preencha o nome.");
      return;
  }

    if (habitat.trim() === "") {
      Alert.alert("Atenção", "Preencha o habitat.");
      return;
    }

    if (String(perigo).trim() === "") {
      Alert.alert("Atenção", "Preencha o nível de perigo.");
      return;
    }

    const nivel = Number(perigo);
    if (!Number.isInteger(nivel) || nivel < 1 || nivel > 5) {
      Alert.alert("Atenção", "O perigo deve ser um número de 1 a 5.");
      return;
    }

    if (idEditando === 0) {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: nome,
        habitat: habitat,
        perigo: perigo,
        poder: poder,
      }),
    });
  }else{
    await fetch(`${API_URL}/${idEditando}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: nome,
        habitat: habitat,
        perigo: perigo,
        poder: poder,
  }),
});
    setIdEditando(0);
}

    setNome("");
    setHabitat("");
    setPerigo("");
    setPoder("");

    buscarCriatura();
  }

    async function excluir(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    buscarCriatura();
  }

    async function editar(item) {
    setIdEditando(item.id);
    setNome(item.nome);
    setHabitat(item.habitat);
    setPerigo(item.perigo);
    setPoder(item.poder);
  }

  function confirmarExclusao(item){
    Alert.alert(
      "Excluir Criatura",
      `Deseja realmente excluir?`,
      [
        { text: "Cancelar" },
        { text: "Excluir", onPress: () => excluir(item.id) },
      ]
    );
  }
  useEffect(() => {
    buscarCriatura();
  }, []);

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Minhas Criaturas" }} />

      <TextInput
        style={styles.campo}
        value={nome}
        onChangeText={setNome}
        placeholder="Nome da Criatura"
      />
      <TextInput
        style={styles.campo}
        value={habitat}
        onChangeText={setHabitat}
        placeholder="Habitat da Criatura"
      />
      <TextInput
        style={styles.campo}
        value={perigo}
        onChangeText={setPerigo}
        keyboardType="numeric"
        placeholder="Nivel de Perigo da criatura (1 a 5)"
      />
      <TextInput
        style={styles.campo}
        value={poder}
        onChangeText={setPoder}
        placeholder="Poder da Criatura"
      />

      <Button title="Salvar Criatura" color="green" onPress={salvarCriatura} />

      <FlatList
        style={styles.lista}
        data={criaturas}
        renderItem={({ item }) => (

          <View style={styles.botaoLateral}>
            <Text style={styles.item}>
                {item.id} - {item.nome} -   {item.habitat} - {item.perigo} - {item.poder}
            </Text>
           <View style={styles.botao}>
              <Button
                title="🖌️"
                onPress={() => {
                editar(item);
                }}/>
              <Button
                title="🗑️"
                color="red"
                onPress={() => {
                confirmarExclusao(item);
                }}/>
              </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  campo: {
    borderWidth: 1,
    borderColor: "#D9DDE3",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#111827",
    marginBottom: 12,
  },

  lista: {
    flex: 1,
    marginTop: 16,

  },

  item: {
    backgroundColor: "#F1F3F6",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    fontSize: 15,
    color: "#111827",
  },

  botaoLateral: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  botao: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10
  }
});
