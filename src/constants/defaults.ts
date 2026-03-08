import { TimerConfig, Settings } from '../types';

export const DEFAULT_CONFIG: TimerConfig = {
   preparation: 10, // 10 segundos
   roundDuration: 300, // 5 minutos
   restDuration: 60, // 1 minuto
   numberOfRounds: 6,
   restAfterLastRound: false,
};

export const DEFAULT_SETTINGS: Settings = {
   audioEnabled: true,
   audioType: 'beep',
   vibrationEnabled: true,
   keepScreenOn: true,
   theme: 'dark',
   timerTextSize: 'normal',
   countdownLastSeconds: true,
};

export const COLORS = {
   preparation: {
      light: '#FF9800',
      dark: '#FFA726',
   },
   round: {
      light: '#4CAF50',
      dark: '#66BB6A',
   },
   rest: {
      light: '#2196F3',
      dark: '#42A5F5',
   },
   completed: {
      light: '#9E9E9E',
      dark: '#757575',
   },
   background: {
      light: '#F5F5F5',
      dark: '#121212',
   },
   surface: {
      light: '#FFFFFF',
      dark: '#1E1E1E',
   },
   text: {
      light: '#000000',
      dark: '#FFFFFF',
   },
   textSecondary: {
      light: '#666666',
      dark: '#AAAAAA',
   },
   border: {
      light: '#E0E0E0',
      dark: '#333333',
   },
};

export const STORAGE_KEYS = {
   PRESETS: '@RollTimer:presets',
   SETTINGS: '@RollTimer:settings',
   LAST_CONFIG: '@RollTimer:lastConfig',
};
