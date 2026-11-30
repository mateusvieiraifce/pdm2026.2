import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Link, router } from 'expo-router';
import { TextInput, PaperProvider } from 'react-native-paper';
import { useState } from 'react';
import api from '../../service/api';


export default function AddProduto() {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [precoCompra, setPrecoCompra] = useState('');
  const [precoVenda, setPrecoVenda] = useState('');
  const [lucro, setLucro] = useState('');

  async function salvar(){
    var produto = {
      nome: nome,
      descricao: descricao,
      precoCompra: precoCompra,
      precoVenda: precoVenda,
      lucro: lucro
    }

    await api.post('/produtos', produto)
      .then((response) => {
        alert('Produto adicionado com sucesso!');
        setNome('');
        setDescricao('');
        setPrecoCompra('');
        setPrecoVenda('');
        setLucro('');
        router.push('/Logado/Produtos');
      })
      .catch((error) => {
        alert('Erro ao adicionar produto: ' + error.message);
      }); 


  }


  return (
     <PaperProvider>
      <View style={styles.container}>
        <TextInput style={{width:"80%", marginBottom:10}}
          label="Nome"
          mode="outlined"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput style={{width:"80%", marginBottom:10}}
          label="Descrição"
          mode="outlined"
          value={descricao}
          onChangeText={setDescricao}
        />
        <TextInput style={{width:"80%", marginBottom:10}}
          label="Preço de Compra"
          mode="outlined"
          value={precoCompra.toString()}
          onChangeText={(text) => setPrecoCompra(parseFloat(text) || 0.0)}
        />

         <TextInput style={{width:"80%", marginBottom:10}}
          label="Preço de Venda"
          mode="outlined"
          value={precoVenda.toString()}
          onChangeText={(text) => setPrecoVenda(parseFloat(text) || 0.0)}
        />
         <TextInput style={{width:"80%", marginBottom:10}}
          label="Lucro"
          mode="outlined"
          value={lucro.toString()}
          onChangeText={(text) => setLucro(parseFloat(text) || 0.0)}
        />
        
        <StatusBar style="auto" />
        <TouchableOpacity style={styles.button} onPress={() => 
          //backend ver usuario e senha, se tiver sucesso, vai para a tela logado, se nao mostro Alert.
          salvar()}>
          <Text style={styles.buttonText}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'top',
  },
  button: {
    backgroundColor: '#5427F5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
