import { useState } from "react";
import { Button, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";

type Produto = {
    nome: string,
    preco: number
};

const PRODUTOS: Produto[] = [
    { nome: 'Caderno', preco: 20 },
    { nome: 'Caneta', preco: 5 },
    { nome: 'Mochila', preco: 80 }
];

export default function Exercicio7_2() {
    const [produto, setProduto] = useState<Produto>(PRODUTOS[0]);
    const [quantidade, setQuantidade] = useState('1');
    const router = useRouter();

    function enviar() {
        const quantidadeInt = Number(quantidade);

        if (!Number.isInteger(quantidadeInt) || quantidadeInt <= 0) {
            return;
        }

        router.navigate({
            pathname: '/resumo-orcamento',
            params: {
                produto: JSON.stringify(produto),
                quantidade: quantidade
            }
        });
    }

    return (
        <View style={styles.tela}>
            <Text>Selecione um produto:</Text>

            {PRODUTOS.map((item) => (
                <Pressable
                    key={item.nome}
                    style={[
                        styles.opcao,
                        produto.nome === item.nome && styles.selecionado
                    ]}
                    onPress={() => setProduto(item)}
                >
                    <Text>{item.nome} - R$ {item.preco.toFixed(2)}</Text>
                </Pressable>
            ))}

            <Text>Quantidade:</Text>
            <TextInput
                style={styles.campo}
                value={quantidade}
                onChangeText={setQuantidade}
                keyboardType="numeric"
            />

            <Button title="Calcular orçamento" onPress={enviar} />
        </View>
    );
}

const styles = StyleSheet.create({
    tela: {
        padding: 10
    },
    opcao: {
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
        marginVertical: 4
    },
    selecionado: {
        backgroundColor: '#bde5bd'
    },
    campo: {
        borderWidth: 2,
        borderRadius: 5,
        marginVertical: 8,
        padding: 6
    }
});