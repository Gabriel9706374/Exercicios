import { useState } from "react";
import { Alert, Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type ItemCompra={
    nome: string,
}

export default function Exercicio6(){
    const [item,setItem] = useState<string>('');
    const [lista, setLista] = useState<ItemCompra[]>([]);
    const [selecionado, setSelecionado] = useState<ItemCompra>();

    function adicionarItem(){
        if(item.trim() === ''){
            Alert.alert('Preencha o item da lista');
            return;
        }
        const ItemNovo: ItemCompra = {
            nome: item
        }

        setLista((anterior) => [...anterior, ItemNovo]);
        setItem('');
    }

    function removerItem(ItemCompra: ItemCompra){
        setLista(lista.filter((item) => item != ItemCompra));
    }

    return(
        <View>
            <Text>Lista de Compras</Text>
            <Text>Item da lista</Text>
            <TextInput style={styles.campo} value={item} onChangeText={setItem}/>
            <Text></Text>
            <Button title={"Adicionar"} onPress={adicionarItem}/>
            <Text></Text>
            <FlatList 
            data={lista}
            renderItem={(item)=>{
                return(
                    <View style={[styles.card, (selecionado === item.item) && { backgroundColor: '#4bec8e' }]}>
                        <Pressable onPress={()=>{setSelecionado((anterior)=> (anterior === item.item) ? undefined : item.item)}}>
                        <Text>Item {item.index +1}: {item.item.nome}</Text>
                        </Pressable>
                        <Button title={"Del"} color={'red'} onPress={() => {removerItem(item.item)}}/>
                    </View>
                )
            }}
            ListEmptyComponent={()=>{
                return(
                    <Text style={{fontSize: 20}}>Sem Itens Cadastrado</Text>
                )
            }}/>
        </View>
    )
}

const styles = StyleSheet.create({
    lista:{ height: 100 },
    card:{ borderWidth: 2, borderRadius: 5, padding: 5, flexDirection: "row", 
    justifyContent: "space-between", margin: 5},
    texto:{ fontSize: 20 },
    titulo:{ fontSize: 30, color: '#000286' },
    separador:{ borderWidth: 2, borderColor: 'red', margin: 5 },
    campo:{ borderWidth: 2, borderRadius: 5, }
});