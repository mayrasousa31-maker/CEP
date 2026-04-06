import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ActivityIndicator
} from 'react-native';

export default function App() {
  const [cep, setCep] = useState('');
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const buscarCep = async () => {
    setErro('');
    setDados(null);

    // validação
    if (cep.length !== 8 || isNaN(cep)) {
      setErro('CEP inválido! Digite 8 números.');
      return;
    }

    try {
      setLoading(true);

      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const json = await resposta.json();

      if (json.erro) {
        setErro('CEP não encontrado!');
      } else {
        setDados(json);
      }

    } catch (error) {
      setErro('Erro na conexão!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Buscar CEP</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP"
        keyboardType="numeric"
        value={cep}
        onChangeText={setCep}
        maxLength={8}
      />

      <Button title="Buscar" onPress={buscarCep} />

      {loading && <ActivityIndicator size="large" />}

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      {dados && (
       <View style={styles.card}>
  <Text style={styles.tituloCard}>Endereço</Text>

  <View style={styles.linha}>
    <Text style={styles.label}>Rua:</Text>
    <Text style={styles.valor}>{dados.logradouro}</Text>
  </View>

  <View style={styles.linha}>
    <Text style={styles.label}>Bairro:</Text>
    <Text style={styles.valor}>{dados.bairro}</Text>
  </View>

  <View style={styles.linha}>
    <Text style={styles.label}>Cidade:</Text>
    <Text style={styles.valor}>{dados.localidade}</Text>
  </View>

  <View style={styles.linha}>
    <Text style={styles.label}>Estado:</Text>
    <Text style={styles.valor}>{dados.uf}</Text>
  </View>
</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  resultado: {
    marginTop: 20,

  },
  erro: {
    color: 'red',
    marginTop: 10,
  },
  card: {
  marginTop: 20,
  padding: 15,
  borderRadius: 10,
  backgroundColor: '#f5f5f5',
  elevation: 3, // sombra Android
},

tituloCard: {
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 10,
  textAlign: 'center',
},

linha: {
  flexDirection: 'row',
  marginBottom: 5,
},

label: {
  fontWeight: 'bold',
  width: 80,
},

valor: {
  flex: 1,
},
});