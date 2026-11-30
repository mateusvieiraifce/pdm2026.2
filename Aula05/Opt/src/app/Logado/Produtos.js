import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {Link} from 'expo-router'
import { useState, useEffect } from 'react';
import api from '../../service/api';
export default function Produtos() {

  const [produtos, setProdutos] = useState([]);
  
  useEffect(() => {
    alert('Turma é brabo');
    api.get('/produtos')
      .then((response) => {
        setProdutos(response.data.produtos);
      })
      .catch((error) => {
        console.error(error);
      });
      
  }, []);
  console.log(produtos)   

  return (
    <View style={styles.container}>
        <Link href="/Logado/Produtos/Adicionar">Adicionar Produto</Link>
    
      <Text>Produtos</Text>
      
       <View style={[styles.row, styles.header]}>
          <Text style={styles.headerCell}>ID</Text>
          <Text style={styles.headerCell}>Produto</Text>
          <Text style={styles.headerCell}>Preço</Text>
        </View>

      {produtos.map((produto) => (
         <View key={produto.id} style={styles.row}>
            <Text style={styles.cell}>{produto.id}</Text>
            <Text style={styles.cell}>{produto.nome}</Text>
            <Text style={styles.cell}>{produto.precoVenda}</Text>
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
    justifyContent: 'center',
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
