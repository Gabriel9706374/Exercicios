import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

export default function Index1() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [ativado, setAtivado] = useState<boolean>(false);

  function Cadastro(){
    if(nome == '' || email == '' || senha == '' || confirmarSenha == '' || confirmarSenha != senha){
      Alert.alert('Não preenchido ou senha não indenticas');
    }else{
      Alert.alert('Cadastrado com sucesso')
    }
  }

  const router = useRouter();

  function navegarExerciciosExemplos(){
    router.navigate('/(tabs)/index')
  }

  function navegarAvaliacao(){
    router.navigate('/Avaliacao1')
  }

  function navegarExemplosTela(){
    router.navigate('/ExemploTela')
  }

  return (
    <View style={styles.tela}>
      <View>
        <Text style={styles.titulo}>Aplicativo da Aula de Dispositivos Móveis</Text>
      </View>
      <View style={styles.corpo}>
        <Pressable
          onPress={navegarExerciciosExemplos}>
          <View style={styles.botao}>
            <Text style={styles.texto_botao}>Exercícios e Exemplos</Text>
          </View>
        </Pressable>

        <Pressable
          onPress={navegarExemplosTela}>
          <View style={styles.botao}>
            <Text style={styles.texto_botao}>Exemplo Tela</Text>
          </View>
        </Pressable>

        {/* <Pressable
          onPress={navegarAvaliacao}>
          <View style={styles.botao}>
            <Text style={styles.texto_botao}>Avaliação 1</Text>
          </View>
        </Pressable> */}
        
      </View>
    </View>

    // <View>
    //   <Text style={styles.titulo}>Nome:</Text>
    //   <TextInput style={styles.campo_texto} value={nome} onChangeText={setNome}/>
    //   <Text style={styles.titulo}>E-Mail:</Text>
    //   <TextInput style={styles.campo_texto} autoComplete='email' keyboardType='email-address' value={email} onChangeText={setEmail}/>
    //   <Text style={styles.titulo}>Senha:</Text>
    //   <TextInput style={styles.campo_texto} secureTextEntry={!ativado} value={senha} onChangeText={setSenha}/>
    //   <Text style={styles.titulo}>Confirmar Senha:</Text>
    //   <TextInput style={styles.campo_texto} secureTextEntry={!ativado} value={confirmarSenha} onChangeText={setConfirmarSenha}/>
    //   <Text>Mostrar senha:</Text>
    //   <Switch value={ativado} onValueChange={(selecionado) => setAtivado(selecionado)}/>
    //   <Button title='Cadastrar' onPress={Cadastro} disabled={senha.length < 6}/>
    // </View>
  );
}

const styles = StyleSheet.create({
  tela: { 
    flex: 1, 
    backgroundColor: '#f8fafc' 
  },
  titulo: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#172554', 
    paddingHorizontal: 16, 
    paddingTop: 12 
  },
  corpo: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: '#cbd5e1',
    justifyContent: 'center',
    alignItems: 'center'
  },
  botao: {
    backgroundColor: 'blue',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 5,
    marginVertical: 5
  },
  texto_botao: {
    color: 'white',
    fontSize: 20
  },
  campo_texto:{ borderWidth: 2, borderColor: '#727272', borderRadius: 5 },
})