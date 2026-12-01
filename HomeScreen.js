import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [coposBebidos, setCoposBebidos] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Controle de Hidratação</Text>
      <Text style={styles.subtitulo}>Acompanhe seu consumo diário de água</Text>

      <View style={styles.card}>
        <Text style={styles.contador}>{coposBebidos}</Text>
        <Text style={styles.label}>copos bebidos hoje</Text>

        <TouchableOpacity
          style={styles.botaoPrimario}
          onPress={() => setCoposBebidos(coposBebidos + 1)}
        >
          <Text style={styles.textoBotao}>+ Registrar 1 Copo (250ml)</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.botaoSecundario}
        onPress={() => navigation.navigate('Reminder')}
      >
        <Text style={styles.textoBotaoSecundario}>Configurar Lembretes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#01579B',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: '#546E7A',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 30,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 25,
  },
  contador: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#0288D1',
  },
  label: {
    fontSize: 16,
    color: '#455A64',
    marginBottom: 20,
  },
  botaoPrimario: {
    backgroundColor: '#0288D1',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoSecundario: {
    backgroundColor: '#E1F5FE',
    borderWidth: 1,
    borderColor: '#0288D1',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  textoBotaoSecundario: {
    color: '#0288D1',
    fontSize: 16,
    fontWeight: 'bold',
  },
});