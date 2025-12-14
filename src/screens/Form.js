// src/screens/Form.js
import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Text, Alert } from 'react-native';
import api from '../services/api';

export default function Form({ navigation, route }) {
  const [cliente, setCliente] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  
  // Verifica se veio algum dado para edição
  const atendimentoEditar = route.params?.atendimento;

  useEffect(() => {
    if (atendimentoEditar) {
      setCliente(atendimentoEditar.cliente);
      setData(atendimentoEditar.data);
      setHora(atendimentoEditar.hora);
    }
  }, [atendimentoEditar]);

  const handleSalvar = async () => {
    try {
      if (atendimentoEditar) {
        // MODO EDIÇÃO (PUT)
        await api.put(`/atendimentos/${atendimentoEditar.id}`, {
          cliente,
          data,
          hora
        });
        Alert.alert("Sucesso", "Atendimento atualizado!");
      } else {
        // MODO CRIAÇÃO (POST)
        await api.post('/atendimentos', {
          cliente,
          data,
          hora
        });
        Alert.alert("Sucesso", "Atendimento criado!");
      }
      navigation.goBack(); // Volta para a Home
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao salvar. Verifique o console.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome do Cliente</Text>
      <TextInput
        style={styles.input}
        value={cliente}
        onChangeText={setCliente}
        placeholder="Ex: João Silva"
      />

      <Text style={styles.label}>Data</Text>
      <TextInput
        style={styles.input}
        value={data}
        onChangeText={setData}
        placeholder="Ex: 20/12"
      />

      <Text style={styles.label}>Hora</Text>
      <TextInput
        style={styles.input}
        value={hora}
        onChangeText={setHora}
        placeholder="Ex: 14:30"
      />

      <Button title="Salvar" onPress={handleSalvar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 16, marginBottom: 5, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
    backgroundColor: '#fff'
  }
});