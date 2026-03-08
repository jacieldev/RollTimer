export interface TimerConfig {
   preparation: number; // en segundos
   roundDuration: number; // en segundos
   restDuration: number; // en segundos
   numberOfRounds: number;
   restAfterLastRound: boolean;
}

export interface Preset {
   id: string;
   name: string;
   config: TimerConfig;
   createdAt: number;
}

export interface Settings {
   audioEnabled: boolean;
   audioType: 'beep' | 'bell';
   vibrationEnabled: boolean;
   keepScreenOn: boolean;
   theme: 'light' | 'dark';
   timerTextSize: 'normal' | 'large';
   countdownLastSeconds: boolean;
}

export type TimerPhase = 'PREPARATION' | 'ROUND' | 'REST' | 'COMPLETED';

export interface TimerState {
   phase: TimerPhase;
   currentRound: number;
   timeRemaining: number;
   isRunning: boolean;
   isPaused: boolean;
   config: TimerConfig;
}

export type RootStackParamList = {
   Main: undefined;
   Timer: { config: TimerConfig };
   Completion: { config: TimerConfig; totalDuration: number };
};

export type MainTabParamList = {
   Config: undefined;
   Presets: undefined;
   Settings: undefined;
};
