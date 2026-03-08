import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SettingsProvider } from './src/contexts/SettingsContext';
import { Navigation } from './src/navigation';

export default function App() {
   return (
      <SettingsProvider>
         <Navigation />
         <StatusBar style="auto" />
      </SettingsProvider>
   );
}
