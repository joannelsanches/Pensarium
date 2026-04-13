import React, { useState } from "react";

import  { View, Text, StyleSheet, TextInput, Button , Alert} from "react-native";

import { auth } from "../firebase";

import { signInWithEmailAndPassword } from "firebase/auth";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { RootStackParamList } from "../App";

type LoginScreenProp = NativeStackNavigationProp<RootStackParamList, "Login" >;

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const navigation = useNavigation<LoginScreenProp>();

    const logar = () => {
        signInWithEmailAndPassword(auth, email, senha)
        .then(() => {
            navigation.replace("Home");
        })
        .catch((error) => {
            Alert.alert("Erro!", error.message);
        });
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Pensarium</Text>
            <Text style={styles.subtitle}>Entre no seu aquário de ideias</Text>

            <Text style={styles.text}>Cadastro</Text>

            <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#7FB3D5"
                autoCapitalize="none"
                value={email}
                onChangeText={(text) => setEmail(text)}
            />

            <TextInput
                style={styles.input}
                placeholder="Senha"
                placeholderTextColor="#7FB3D5"
                value={senha}
                onChangeText={(text) => setSenha(text)}
                secureTextEntry
            />

            <Button title="Entrar" onPress={logar} color="#1B6CA8"/>

            <View style={styles.buttonContainer}>
                <Button
                    title="Criar nova conta"
                    onPress={() => navigation.navigate("Register")}
                    color="#4FC3F7"
                />
            </View>

        </View>
    )
}

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#06141B",
      padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#E0F7FA",
        marginBottom: 5,
    },

    subtitle: {
        color: "#7FB3D5",
        marginBottom: 20,
    },

    text: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 15,
        color: "#E0F7FA",
    },

    buttonContainer: {
        marginTop: 20,
    }, 

    input: {
        width: "85%",
        height: 48,
        borderColor: "#1B6CA8",
        borderWidth: 1,
        borderRadius: 14,
        paddingHorizontal: 12,
        marginBottom: 12,
        backgroundColor: "#0B2A3A",
        color: "#E0F7FA",
    },      
});
