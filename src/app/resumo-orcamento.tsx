import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

type Produto = {
    nome: string,
    preco: number
};

export default function ResumoOrcamento() {
    const { produto, quantidade } = useLocalSearchParams<{
        produto: string,
        quantidade: string
    }>();

    const produtoObjeto: Produto = JSON.parse(produto);
    const quantidadeInt = Number(quantidade);
    const total = produtoObjeto.preco * quantidadeInt;

    return (
        <View style={{ padding: 10 }}>
            <Text>Resumo do Orçamento</Text>
            <Text>Produto: {produtoObjeto.nome}</Text>
            <Text>Preço: R$ {produtoObjeto.preco.toFixed(2)}</Text>
            <Text>Quantidade: {quantidadeInt}</Text>
            <Text>Total: R$ {total.toFixed(2)}</Text>
        </View>
    );
}