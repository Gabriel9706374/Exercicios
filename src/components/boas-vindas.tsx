import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function BoasVindas() {
    const { nome } = useLocalSearchParams<{ nome: string }>();

    return (
        <View style={{ padding: 10 }}>
            <Text>Bem-vindo(a), {nome}!</Text>
        </View>
    );
}