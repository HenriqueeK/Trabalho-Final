import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {StyleSheet,Text, View, Button, FlatList, TextInput, Alert, Pressable} from "react-native";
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

  const nivelPerigo = {
    1: "Inofensivel",
    2: "Pouco Perigoso",
    3: "CUIDADO!!",
    4: "MUITO CUIDADO!",
    5: "FOJEEE!",
  };

  async function buscarCriatura() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setCriaturas(dados);
  }

  async function salvarCriatura() {
    if (nome === "") {
      Alert.alert("Atenção", "Preencha o nome.");
      return;
  }

    if (habitat === "") {
      Alert.alert("Atenção", "Preencha o habitat.");
      return;
    }

    const nivel = Number(perigo);
    if (nivel < 1 || nivel > 5) {
      Alert.alert("Atenção", "O perigo deve de 1 a 5.");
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
      <View style={styles.formulario}>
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

      </View>

      <Pressable title="Salvar Criatura" onPress={salvarCriatura} style={styles.botaoSalvar}>
       <Text style={styles.botaoSalvarTexto}>Salvar Criatura</Text>
      </Pressable>

      <FlatList
        style={styles.lista}
        data={criaturas}
        renderItem={({ item }) => (

          <View style={styles.botaoLateral}>
            <Text style={styles.item}>
                {item.id} - {item.nome} -   {item.habitat} - {item.perigo} {nivelPerigo[item.perigo]} - {item.poder}
            </Text>
           <View style={styles.botao}>
              <Button
                title="✏️"
                color="#FBF3E2"
                onPress={() => {
                editar(item);
                }}/>
              <Button
                title="✕"
                color="#8C1F1F"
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
    backgroundColor: "#F4E8D0",
    paddingHorizontal: 16,
    paddingTop: 16,
  
  },

  campo: {
    borderWidth: 1,
    borderColor: "#5C3A21",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#2B1B0E",
    marginBottom: 12,
    fontFamily: "monospace",
    
  },

  lista: {
    flex: 1,
    marginTop: 16,

  },

  item: {
    flex: 1,
    fontFamily: "Cinzel_700Bold", 
    fontSize: 17, 
    color: "#2B1B0E"
  },

  botaoLateral: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FBF3E2",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D9C7A3",
    padding: 14,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },

  botao: {
    flexDirection: "row",
    gap: 8,
  },

  formulario: {
  backgroundColor: "#FBF3E2",
  borderRadius: 14,
  borderWidth: 1,
  borderColor: "#D9C7A3",
  padding: 16,
  marginBottom: 16,
},

botaoSalvar: {
  backgroundColor: "#6B4A2F",
  borderColor: "#D9C7A3",
  borderWidth: 1.5,
  borderRadius: 10,
  paddingVertical: 14,
  alignItems: "center",
  marginTop: 4,
  marginBottom: 12,
},

botaoSalvarTexto: { 
  color: "#F4E8D0", 
  fontSize: 17, 
  fontFamily: "MedievalSharp_400Regular", 
  letterSpacing: 0.5 },

});
