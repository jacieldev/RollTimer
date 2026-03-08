import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { Settings } from '../types';
import { DEFAULT_SETTINGS } from '../constants/defaults';
import { loadSettings, saveSettings } from '../utils/storage';
import { initializeAudio } from '../utils/audio';

interface SettingsContextType {
   settings: Settings;
   updateSettings: (newSettings: Partial<Settings>) => Promise<void>;
   isLoading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
   const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
   const [isLoading, setIsLoading] = useState(true);

   useEffect(() => {
      const initSettings = async () => {
         try {
            const loadedSettings = await loadSettings();
            setSettings(loadedSettings);
            await initializeAudio();
         } catch (error) {
            console.error('Error initializing settings:', error);
         } finally {
            setIsLoading(false);
         }
      };

      initSettings();
   }, []);

   const updateSettings = async (newSettings: Partial<Settings>) => {
      const updated = { ...settings, ...newSettings };
      setSettings(updated);
      await saveSettings(updated);
   };

   return (
      <SettingsContext.Provider value={{ settings, updateSettings, isLoading }}>
         {children}
      </SettingsContext.Provider>
   );
};

export const useSettings = (): SettingsContextType => {
   const context = useContext(SettingsContext);
   if (!context) {
      throw new Error('useSettings must be used within a SettingsProvider');
   }
   return context;
};
