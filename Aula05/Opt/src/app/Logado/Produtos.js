import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Link, router } from 'expo-router'
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faPlus, faPencil, faMinus } from '@fortawesome/free-solid-svg-icons';
import api from '../../service/api';
export default function Produtos() {

  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    api.get('/produtos')
      .then((response) => {
        setProdutos(response.data.produtos);
      })
      .catch((error) => {
        console.error(error);
      });

  }, []);
  console.log(produtos)

  async function deletarProduto(id) {
    try {
      await api.delete(`/produtos/${id}`);
      setProdutos(produtos.filter((produto) => produto.id !== id));
      alert('Produto deletado com sucesso!');
    } catch (error) {
      console.error(error);
      alert('Erro ao deletar produto: ' + error.message);
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={() =>
        //backend ver usuario e senha, se tiver sucesso, vai para a tela logado, se nao mostro Alert.
        router.push('/Logado/AddProduto')}>
        <FontAwesomeIcon icon={faPlus} size={20} color="white" />

      </TouchableOpacity>
      <View style={[styles.row, styles.header]}>

        <Text style={styles.headerCell}>Produto</Text>
        <Text style={styles.headerCell}>Preço</Text>
        <Text style={styles.headerCell}>Editar</Text>
        <Text style={styles.headerCell}>Excluir</Text>
      </View>

      {produtos.map((produto) => (
        <View key={produto.id} style={styles.row}>
          <Text style={styles.cell}>{produto.nome}</Text>
          <Text style={styles.cell}>{produto.precoVenda}</Text>

          <TouchableOpacity style={styles.cell} onPress={() => {
            router.push({
            pathname: '/Logado/produto/[id]',
            params: {
              id: produto.id
            }
          })
          }}>
            <FontAwesomeIcon icon={faPencil} size={10} color="black" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.cell} onPress={() => {
            Alert.alert(
              'Confirmar Exclusão',
              'Deseja realmente excluir este produto?',
              [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Excluir', onPress: () => deletarProduto(produto.id) }
              ]
            );
          }}>
            <FontAwesomeIcon icon={faMinus} size={10} color="black" />
          </TouchableOpacity>
        </View>
      ))}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'top',
  },
  table: {
    borderWidth: 1,
    borderColor: '#ccc',
  },

  row: {
    flexDirection: 'row',
  },

  header: {
    backgroundColor: '#1976D2',
  },

  cell: {
    width: 110,
    padding: 12,
    borderWidth: 0.5,
    borderColor: '#ccc',
    textAlign: 'center',
    color: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#5427F5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginBottom: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  headerCell: {
    width: 110,
    padding: 12,
    borderWidth: 0.5,
    borderColor: '#ccc',
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#fff',
  },
});
