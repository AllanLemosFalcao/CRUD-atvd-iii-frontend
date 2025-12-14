// src/screens/Home.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import api from '../services/api'; // Importando seu arquivo api.js

export default function Home({ navigation }) {
  const [atendimentos, setAtendimentos] = useState([]);

  // Função para buscar dados do backend
  const carregarDados = async () => {
    try {
      const response = await api.get('/atendimentos');
      setAtendimentos(response.data);
    } catch (error) {
      Alert.alert("Erro", "Falha ao carregar atendimentos. O backend está rodando?");
    }
  };

  // Recarrega a lista toda vez que a tela ganha foco (quando volta do Form)
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      carregarDados();
    });
    return unsubscribe;
  }, [navigation]);

  // Função para deletar
  const deletarAtendimento = async (id) => {
    try {
      await api.delete(`/atendimentos/${id}`);
      carregarDados(); // Recarrega a lista após deletar
    } catch (error) {
      Alert.alert("Erro", "Não foi possível deletar.");
    }
  };

  return (
    <View style={styles.container}>
      <Button 
        title="Novo Atendimento" 
        onPress={() => navigation.navigate('Form')} 
      />

      <FlatList
        data={atendimentos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.cliente}>{item.cliente}</Text>
              <Text>{item.data} às {item.hora}</Text>
            </View>
            
            <View style={styles.botoes}>
              {/* Botão Editar: Navega passando o item inteiro como parametro */}
              <Button 
                title="Editar" 
                onPress={() => navigation.navigate('Form', { atendimento: item })} 
              />
              <View style={{ width: 10 }} /> 
              {/* Botão Deletar */}
              <Button 
                title="X" 
                color="red" 
                onPress={() => deletarAtendimento(item.id)} 
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2
  },
  cliente: { fontWeight: 'bold', fontSize: 16 },
  botoes: { flexDirection: 'row' }
});