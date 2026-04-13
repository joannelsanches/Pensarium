import { useEffect, useState } from "react";
import {
  View, Text, StyleSheet, Button,
  Alert, TextInput, FlatList, TouchableOpacity
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker"; // 

import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { RootStackParamList } from "../App";

import {
  collection, addDoc, onSnapshot,
  query, where, deleteDoc, doc, updateDoc
} from "firebase/firestore";

type HomeScreenProp = NativeStackNavigationProp<RootStackParamList, "Home">;

type Ideia = {
  id: string;
  descricao: string;
  executada: boolean;
  data?: any; 
};

export default function Home() {

  const navigation = useNavigation<HomeScreenProp>();

  const [texto, setTexto] = useState("");
  const [ideias, setIdeias] = useState<Ideia[]>([]);
  const [editando, setEditando] = useState<Ideia | null>(null);

  const [data, setData] = useState(new Date()); // 
  const [mostrarData, setMostrarData] = useState(false); // 

  const ideiasRef = collection(db, "ideias");

  useEffect(() => {
    const q = query(ideiasRef, where("userId", "==", auth.currentUser?.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista: Ideia[] = [];
      snapshot.forEach((doc) => {
        lista.push({
          id: doc.id,
          ...doc.data()
        } as Ideia);
      });
      setIdeias(lista);
    });

    return () => unsubscribe();
  }, []);

  const salvar = async () => {
    if (texto.trim() === "") {
      Alert.alert("Digite uma ideia");
      return;
    }

    if (editando) {
      await updateDoc(doc(db, "ideias", editando.id), {
        descricao: texto,
        data: data 
      });
      setEditando(null);
    } else {
      await addDoc(ideiasRef, {
        descricao: texto,
        executada: false,
        data: data, 
        userId: auth.currentUser?.uid
      });
    }

    setTexto("");
  };

  const excluir = async (id: string) => {
    await deleteDoc(doc(db, "ideias", id));
  };

  const toggleExecutada = async (item: Ideia) => {
    await updateDoc(doc(db, "ideias", item.id), {
      executada: !item.executada
    });
  };

  const deslogar = () => {
    signOut(auth).then(() => {
      navigation.replace("Login");
    });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Pensarium </Text>
      <Text style={styles.subtitulo}>Aquário de ideias!</Text>

      <Text style={styles.email}>
        Logado como: {auth.currentUser?.email}
      </Text>

      <TextInput
        placeholder="Digite sua ideia..."
        placeholderTextColor="#7FB3D5"
        value={texto}
        onChangeText={setTexto}
        style={styles.input}
      />

      {/* BOTÃO DATA */}
      <Button
        title="Escolher data 📅"
        onPress={() => setMostrarData(true)}
        color="#4FC3F7"
      />

      {/* PICKER */}
      {mostrarData && (
        <DateTimePicker
          value={data}
          mode="date"
          onChange={(event, selectedDate) => {
            setMostrarData(false);
            if (selectedDate) setData(selectedDate);
          }}
        />
      )}

      <Button
        title={editando ? "Atualizar Ideia" : "Salvar Ideia"}
        onPress={salvar}
        color="#1B6CA8"
      />

      <FlatList
        data={ideias}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.item}>

            <TouchableOpacity onPress={() => toggleExecutada(item)}>
              <Text style={[
                styles.textoItem,
                { textDecorationLine: item.executada ? "line-through" : "none" }
              ]}>
                {item.descricao}
              </Text>

              {/* MOSTRAR DATA */}
              <Text style={{ color: "#7FB3D5", fontSize: 12 }}>
                {item.data?.toDate?.().toLocaleDateString?.() || ""}
              </Text>

            </TouchableOpacity>

            <View style={styles.botoes}>
              <Button title="Editar" onPress={() => {
                setTexto(item.descricao);
                setEditando(item);
              }} color="#4FC3F7"/>

              <Button title="Excluir" color="#EF5350" onPress={() => excluir(item.id)} />
            </View>

          </View>
        )}
      />

      <View style={styles.footer}>
        <Button title="Sair" onPress={deslogar} color="#EF5350" />
      </View>

    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#021936",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#E0F7FA",
    textAlign: "center",
    marginBottom: 4,
  },

  subtitulo: {
    color: "#7FB3D5",
    textAlign: "center",
    marginBottom: 5,
  },

  email: {
    color: "#4FC3F7",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#1B6CA8",
    marginVertical: 12,
    padding: 10,
    borderRadius: 14,
    backgroundColor: "#0B2A3A",
    color: "#E0F7FA",
  },

  item: {
    marginVertical: 8,
    padding: 14,
    borderRadius: 16,
    backgroundColor: "#0B2A3A",
    borderWidth: 1,
    borderColor: "#164863",
  },

  textoItem: {
    color: "#E0F7FA",
    fontSize: 15,
    marginBottom: 8,
  },

  botoes: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  footer: {
    marginTop: 10,
  },
});