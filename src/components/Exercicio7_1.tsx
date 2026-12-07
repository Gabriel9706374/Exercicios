import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";

export default function Exercicio7_1() {
    const [nome, setNome] = useState('');
    const router = useRouter();

    function navegar() {
        if (nome.trim() === '') {
            return;
        }

        router.navigate({
            pathname: '/boas-vindas',
            params: { nome: nome }
        });
    }

    return (
        <View style={styles.tela}>
            <Text>Digite seu nome:</Text>
            <TextInput
                style={styles.campo}
                value={nome}
                onChangeText={setNome}
            />
            <Button title="Enviar" onPress={navegar} />
        </View>
    );
}

const styles = StyleSheet.create({
    tela: {
        padding: 10
    },
    campo: {
        borderWidth: 2,
        borderRadius: 5,
        marginVertical: 8,
        padding: 6
    }
});