import AsyncStorage from '@react-native-async-storage/async-storage';
import { Preset, Settings, TimerConfig } from '../types';
import { STORAGE_KEYS, DEFAULT_SETTINGS } from '../constants/defaults';

export const savePresets = async (presets: Preset[]): Promise<void> => {
   try {
      await AsyncStorage.setItem(STORAGE_KEYS.PRESETS, JSON.stringify(presets));
   } catch (error) {
      console.error('Error saving presets:', error);
      throw error;
   }
};

export const loadPresets = async (): Promise<Preset[]> => {
   try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PRESETS);
      return data ? JSON.parse(data) : [];
   } catch (error) {
      console.error('Error loading presets:', error);
      return [];
   }
};

export const saveSettings = async (settings: Settings): Promise<void> => {
   try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
   } catch (error) {
      console.error('Error saving settings:', error);
      throw error;
   }
};

export const loadSettings = async (): Promise<Settings> => {
   try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : DEFAULT_SETTINGS;
   } catch (error) {
      console.error('Error loading settings:', error);
      return DEFAULT_SETTINGS;
   }
};

export const saveLastConfig = async (config: TimerConfig): Promise<void> => {
   try {
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_CONFIG, JSON.stringify(config));
   } catch (error) {
      console.error('Error saving last config:', error);
   }
};

export const loadLastConfig = async (): Promise<TimerConfig | null> => {
   try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.LAST_CONFIG);
      return data ? JSON.parse(data) : null;
   } catch (error) {
      console.error('Error loading last config:', error);
      return null;
   }
};
