import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';
import { MainTabParamList, RootStackParamList } from '../types';

// Pantallas
import { ConfigScreen } from '../screens/ConfigScreen';
import { PresetsScreen } from '../screens/PresetsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { TimerScreen } from '../screens/TimerScreen';
import { CompletionScreen } from '../screens/CompletionScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

// Iconos simples con texto
const TabIcon = ({ label, focused }: { label: string; focused: boolean }) => {
   const icons: { [key: string]: string } = {
      Config: '⚙️',
      Presets: '📋',
      Settings: '🔧',
   };

   return (
      <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.6 }}>
         {icons[label]}
      </Text>
   );
};

const MainTabs = () => {
   const { settings } = useSettings();
   const theme = settings.theme;

   return (
      <Tab.Navigator
         screenOptions={{
            tabBarActiveTintColor: '#4CAF50',
            tabBarInactiveTintColor: COLORS.textSecondary[theme],
            tabBarStyle: {
               backgroundColor: COLORS.surface[theme],
               borderTopColor: COLORS.border[theme],
               paddingBottom: 8,
               paddingTop: 8,
               height: 64,
            },
            headerStyle: {
               backgroundColor: COLORS.surface[theme],
            },
            headerTintColor: COLORS.text[theme],
            headerShadowVisible: false,
         }}
      >
         <Tab.Screen
            name="Config"
            component={ConfigScreen}
            options={{
               title: 'Configurar',
               tabBarLabel: 'Configurar',
               tabBarIcon: ({ focused }) => <TabIcon label="Config" focused={focused} />,
            }}
         />
         <Tab.Screen
            name="Presets"
            component={PresetsScreen}
            options={{
               title: 'Presets',
               tabBarLabel: 'Presets',
               tabBarIcon: ({ focused }) => <TabIcon label="Presets" focused={focused} />,
            }}
         />
         <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
               title: 'Ajustes',
               tabBarLabel: 'Ajustes',
               tabBarIcon: ({ focused }) => <TabIcon label="Settings" focused={focused} />,
            }}
         />
      </Tab.Navigator>
   );
};

export const Navigation = () => {
   const { settings } = useSettings();
   const theme = settings.theme;

   return (
      <NavigationContainer>
         <Stack.Navigator
            screenOptions={{
               headerStyle: {
                  backgroundColor: COLORS.surface[theme],
               },
               headerTintColor: COLORS.text[theme],
               headerShadowVisible: false,
               contentStyle: {
                  backgroundColor: COLORS.background[theme],
               },
            }}
         >
            <Stack.Screen
               name="Main"
               component={MainTabs}
               options={{ headerShown: false }}
            />
            <Stack.Screen
               name="Timer"
               component={TimerScreen}
               options={{
                  title: 'En entrenamiento',
                  headerBackTitle: 'Volver',
               }}
            />
            <Stack.Screen
               name="Completion"
               component={CompletionScreen}
               options={{
                  title: 'Completado',
                  headerBackTitle: 'Volver',
                  headerLeft: () => null, // No permitir volver atrás
               }}
            />
         </Stack.Navigator>
      </NavigationContainer>
   );
};
