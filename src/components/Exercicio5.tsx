import { FlatList, StyleSheet, Text, View } from "react-native";

type Aluno = {
    id: string,
    nome: string,
    idade: number
}

export default function Exercicio5(){
    const listaAluno: Aluno[] = [
        { id: '1', nome: 'Gabriel', idade: 19 },
        { id: '2', nome: 'Alan', idade: 10 },
        { id: '3', nome: 'Ana', idade: 29 },
        { id: '4', nome: 'Caio', idade: 9 },
    ];

    return(
        <View>
            <FlatList 
            data={listaAluno}
            renderItem={(item)=>{
                return(
                    <View style={style.card}>
                        <Text style={style.texto}>ID: {item.item.id}</Text>
                        <Text style={style.texto}>Nome: {item.item.nome}</Text>
                        <Text style={style.texto}>Idade: {item.item.idade}</Text>
                    </View>
                )
            }}
            ListHeaderComponent={()=>{
                return(
                    <View>
                        <Text style={style.titulo}>Lista de Aluno(s)</Text>
                    </View>
                )}}
            ListFooterComponent={()=>{
                return(
                    <View>
                        <Text>Fim da lista de aluno(s)</Text>
                    </View>
                )
            }}
            ItemSeparatorComponent={()=>{
                return(
                    <View style={style.separador}></View>
                )
            }}/>
        </View>
    )
}

const style = StyleSheet.create({
    card:{ borderWidth: 2, borderRadius: 5, padding: 5, borderColor: '#007f88' },
    texto:{ fontSize: 25 },
    titulo:{ fontSize: 35, color: '#007f88' },
    separador:{ borderWidth: 2, borderColor: '#ffff' }
});