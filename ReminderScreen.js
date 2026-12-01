import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as Notifications from 'expo-notifications';

export default function ReminderScreen({ navigation }) {
  const [statusMensagem, setStatusMensagem] = useState(
    'Escolha um intervalo abaixo para agendar seu alerta.'
  );
  const [erroPermissao, setErroPermissao] = useState(false);

  const agendarLembrete = async (segundos) => {
    try {
      // 1. Verifica ou solicita permissão ao usuário
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      // 2. Trata o caso em que a permissão é negada sem gerar erro no app
      if (finalStatus !== 'granted') {
        setErroPermissao(true);
        setStatusMensagem(
          'Permissão para notificações negada. Habilite nas configurações do seu aparelho para receber lembretes.'
        );
        return;
      }

      setErroPermissao(false);

      // 3. Agenda a notificação local
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Hora de beber água! 💧',
          body: 'Mantenha-se hidratado. Tome um copo de água agora.',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: segundos,
        },
      });

      setStatusMensagem(`Lembrete agendado com sucesso para daqui a ${segundos} segundos!`);
    } catch (error) {
      // Previne falhas caso seja executado em ambiente web sem suporte completo
      setErroPermissao(true);
      setStatusMensagem(
        'Não foi possível agendar no navegador. Teste no celular via aplicativo Expo Go.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Notificações de Hidratação</Text>
      <Text style={styles.descricao}>
        Toque em uma das opções para testar o disparo da notificação nativa:
      </Text>

      <TouchableOpacity
        style={styles.botaoOpcao}
        onPress={() => agendarLembrete(5)}
      >
        <Text style={styles.textoBotao}>Lembrar em 5 segundos (Teste Rápido)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoOpcao}
        onPress={() => agendarLembrete(30)}
      >
        <Text style={styles.textoBotao}>Lembrar em 30 segundos</Text>
      </TouchableOpacity>

      <View style={[styles.caixaStatus, erroPermissao && styles.caixaErro]}>
        <Text style={[styles.textoStatus, erroPermissao && styles.textoErro]}>
          {statusMensagem}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoVoltar}>Voltar para o Início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF',
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#01579B',
    marginBottom: 10,
    textAlign: 'center',
  },
  descricao: {
    fontSize: 15,
    color: '#546E7A',
    textAlign: 'center',
    marginBottom: 25,
  },
  botaoOpcao: {
    backgroundColor: '#0288D1',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  caixaStatus: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    marginTop: 20,
    marginBottom: 25,
  },
  caixaErro: {
    backgroundColor: '#FFEBEE',
    borderColor: '#E53935',
  },
  textoStatus: {
    color: '#2E7D32',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
  textoErro: {
    color: '#C62828',
  },
  botaoVoltar: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  textoVoltar: {
    color: '#0288D1',
    fontSize: 16,
    fontWeight: 'bold',
  },
});