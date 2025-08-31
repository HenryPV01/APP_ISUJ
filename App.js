import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Importar pantallas
import Inicio from './screens/Inicio';
import Carreras from './screens/Carreras';
import Admisiones from './screens/Admisiones';
import Contacto from './screens/Contacto';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Navigator de pestañas
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Inicio') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Contacto') {
            iconName = focused ? 'mail' : 'mail-outline';
          } else if (route.name === 'Carreras') {
            iconName = focused ? 'school' : 'school-outline';
          } else if (route.name === 'Admisiones') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2c3e50',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Inicio" component={Inicio} />
      <Tab.Screen name="Carreras" component={Carreras} />
      <Tab.Screen name="Admisiones" component={Admisiones} />
      <Tab.Screen name="Contacto" component={Contacto} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Main" 
          component={TabNavigator} 
          options={{ headerShown: false }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
