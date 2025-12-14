// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Home from './src/screens/Home';
import Form from './src/screens/Form';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ title: 'Meus Atendimentos' }} 
        />
        <Stack.Screen 
          name="Form" 
          component={Form} 
          options={{ title: 'Cadastro' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}