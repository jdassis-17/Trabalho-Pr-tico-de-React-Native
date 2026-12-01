import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';

import HomeScreen from './screens/HomeScreen';
import ReminderScreen from './screens/ReminderScreen';

// Configura como a notificação deve se comportar se o app estiver aberto
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#0288D1' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'HydraTrack - Início' }} 
        />
        <Stack.Screen 
          name="Reminder" 
          component={ReminderScreen} 
          options={{ title: 'Agendar Lembrete' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}