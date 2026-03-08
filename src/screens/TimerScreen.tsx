import React, { useState, useEffect, useRef } from 'react';
import {
   View,
   Text,
   StyleSheet,
   Alert,
   Animated,
   Dimensions,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { RootStackParamList, TimerPhase } from '../types';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';
import { Button } from '../components/Button';
import { formatTime, calculateTotalDuration } from '../utils/helpers';
import { playBeep, playBell, vibrate } from '../utils/audio';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Timer'>;
type ScreenRouteProp = RouteProp<RootStackParamList, 'Timer'>;

const { width } = Dimensions.get('window');
const TIMER_SIZE = Math.min(width * 0.7, 300);

export const TimerScreen: React.FC = () => {
   const navigation = useNavigation<NavigationProp>();
   const route = useRoute<ScreenRouteProp>();
   const { config } = route.params;
   const { settings } = useSettings();
   const theme = settings.theme;

   const [phase, setPhase] = useState<TimerPhase>('PREPARATION');
   const [currentRound, setCurrentRound] = useState(1);
   const [timeRemaining, setTimeRemaining] = useState(config.preparation);
   const [isRunning, setIsRunning] = useState(true);
   const [isPaused, setIsPaused] = useState(false);

   const intervalRef = useRef<NodeJS.Timeout | null>(null);
   const pulseAnim = useRef(new Animated.Value(1)).current;
   const flashAnim = useRef(new Animated.Value(0)).current;

   useEffect(() => {
      if (settings.keepScreenOn) {
         activateKeepAwakeAsync();
      }

      return () => {
         if (settings.keepScreenOn) {
            deactivateKeepAwake();
         }
         if (intervalRef.current) {
            clearInterval(intervalRef.current);
         }
      };
   }, [settings.keepScreenOn]);

   useEffect(() => {
      if (isRunning && !isPaused) {
         intervalRef.current = setInterval(() => {
            setTimeRemaining((prev) => {
               if (prev <= 1) {
                  // Cambio de fase
                  return 0;
               }

               // Cuenta regresiva últimos 3 segundos
               if (settings.countdownLastSeconds && prev <= 3) {
                  playAlert();
               }

               return prev - 1;
            });
         }, 1000);
      } else {
         if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
         }
      }

      return () => {
         if (intervalRef.current) {
            clearInterval(intervalRef.current);
         }
      };
   }, [isRunning, isPaused]);

   useEffect(() => {
      if (timeRemaining === 0 && isRunning) {
         handlePhaseChange();
      }
   }, [timeRemaining, isRunning]);

   useEffect(() => {
      // Animación de pulso
      Animated.loop(
         Animated.sequence([
            Animated.timing(pulseAnim, {
               toValue: 1.05,
               duration: 1000,
               useNativeDriver: true,
            }),
            Animated.timing(pulseAnim, {
               toValue: 1,
               duration: 1000,
               useNativeDriver: true,
            }),
         ])
      ).start();
   }, []);

   const playAlert = () => {
      if (settings.audioEnabled) {
         if (settings.audioType === 'bell') {
            playBell();
         } else {
            playBeep();
         }
      }
      if (settings.vibrationEnabled) {
         vibrate();
      }
   };

   const flashScreen = () => {
      Animated.sequence([
         Animated.timing(flashAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
         }),
         Animated.timing(flashAnim, {
            toValue: 0,
            duration: 150,
            useNativeDriver: false,
         }),
      ]).start();
   };

   const handlePhaseChange = () => {
      playAlert();
      flashScreen();

      if (phase === 'PREPARATION') {
         // Ir al primer round
         setPhase('ROUND');
         setTimeRemaining(config.roundDuration);
      } else if (phase === 'ROUND') {
         if (currentRound < config.numberOfRounds) {
            // Ir a descanso
            setPhase('REST');
            setTimeRemaining(config.restDuration);
         } else {
            // Último round completado
            if (config.restAfterLastRound) {
               setPhase('REST');
               setTimeRemaining(config.restDuration);
            } else {
               // Finalizar
               completeRoutine();
            }
         }
      } else if (phase === 'REST') {
         // Ir al siguiente round o finalizar
         if (currentRound >= config.numberOfRounds) {
            completeRoutine();
         } else {
            setCurrentRound((prev) => prev + 1);
            setPhase('ROUND');
            setTimeRemaining(config.roundDuration);
         }
      }
   };

   const completeRoutine = () => {
      setPhase('COMPLETED');
      setIsRunning(false);

      const totalDuration = calculateTotalDuration(
         config.preparation,
         config.roundDuration,
         config.restDuration,
         config.numberOfRounds,
         config.restAfterLastRound
      );

      navigation.replace('Completion', { config, totalDuration });
   };

   const handlePauseResume = () => {
      setIsPaused(!isPaused);
   };

   const handleStop = () => {
      Alert.alert(
         'Terminar entrenamiento',
         '¿Estás seguro de que quieres terminar el entrenamiento?',
         [
            { text: 'Cancelar', style: 'cancel' },
            {
               text: 'Terminar',
               style: 'destructive',
               onPress: () => {
                  navigation.goBack();
               },
            },
         ]
      );
   };

   const getPhaseColor = () => {
      switch (phase) {
         case 'PREPARATION':
            return COLORS.preparation[theme];
         case 'ROUND':
            return COLORS.round[theme];
         case 'REST':
            return COLORS.rest[theme];
         default:
            return COLORS.completed[theme];
      }
   };

   const getPhaseText = () => {
      switch (phase) {
         case 'PREPARATION':
            return 'PREPARACIÓN';
         case 'ROUND':
            return 'ROUND';
         case 'REST':
            return 'DESCANSO';
         default:
            return 'COMPLETADO';
      }
   };

   const getNextPhaseText = () => {
      if (phase === 'PREPARATION') {
         return `Sigue: Round ${formatTime(config.roundDuration)}`;
      } else if (phase === 'ROUND') {
         if (currentRound < config.numberOfRounds) {
            return `Sigue: Descanso ${formatTime(config.restDuration)}`;
         } else if (config.restAfterLastRound) {
            return `Sigue: Descanso ${formatTime(config.restDuration)}`;
         } else {
            return 'Sigue: Finalización';
         }
      } else if (phase === 'REST') {
         if (currentRound < config.numberOfRounds) {
            return `Sigue: Round ${formatTime(config.roundDuration)}`;
         } else {
            return 'Sigue: Finalización';
         }
      }
      return '';
   };

   const getProgress = () => {
      let currentDuration = 0;
      switch (phase) {
         case 'PREPARATION':
            currentDuration = config.preparation;
            break;
         case 'ROUND':
            currentDuration = config.roundDuration;
            break;
         case 'REST':
            currentDuration = config.restDuration;
            break;
      }

      return currentDuration > 0 ? (currentDuration - timeRemaining) / currentDuration : 0;
   };

   const phaseColor = getPhaseColor();
   const progress = getProgress();

   return (
      <View style={[styles.container, { backgroundColor: COLORS.background[theme] }]}>
         {/* Flash overlay */}
         <Animated.View
            style={[
               styles.flashOverlay,
               {
                  backgroundColor: phaseColor,
                  opacity: flashAnim,
               },
            ]}
            pointerEvents="none"
         />

         <View style={styles.content}>
            {/* Fase actual */}
            <Text style={[styles.phaseText, { color: phaseColor }]}>
               {getPhaseText()}
            </Text>

            {/* Round actual */}
            {phase !== 'PREPARATION' && (
               <Text style={[styles.roundText, { color: COLORS.textSecondary[theme] }]}>
                  Round {currentRound} de {config.numberOfRounds}
               </Text>
            )}

            {/* Timer con anillo de progreso */}
            <View style={styles.timerContainer}>
               <Animated.View
                  style={[
                     styles.progressRing,
                     {
                        borderColor: phaseColor,
                        transform: [{ scale: pulseAnim }],
                     },
                  ]}
               >
                  <View style={styles.progressBackground}>
                     <View
                        style={[
                           styles.progressFill,
                           {
                              backgroundColor: phaseColor,
                              transform: [{ rotate: `${progress * 360}deg` }],
                           },
                        ]}
                     />
                  </View>
               </Animated.View>

               <Text
                  style={[
                     styles.timerText,
                     {
                        color: COLORS.text[theme],
                        fontSize: settings.timerTextSize === 'large' ? 80 : 64,
                     },
                  ]}
               >
                  {formatTime(timeRemaining)}
               </Text>
            </View>

            {/* Siguiente fase */}
            <Text style={[styles.nextPhaseText, { color: COLORS.textSecondary[theme] }]}>
               {getNextPhaseText()}
            </Text>

            {/* Controles */}
            <View style={styles.controls}>
               <Button
                  title={isPaused ? 'Reanudar' : 'Pausar'}
                  onPress={handlePauseResume}
                  variant="primary"
                  style={styles.controlButton}
               />
               <Button
                  title="Terminar"
                  onPress={handleStop}
                  variant="danger"
                  style={styles.controlButton}
               />
            </View>
         </View>
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
   },
   flashOverlay: {
      ...StyleSheet.absoluteFillObject,
      zIndex: 1000,
   },
   content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
   },
   phaseText: {
      fontSize: 36,
      fontWeight: 'bold',
      marginBottom: 12,
      letterSpacing: 2,
   },
   roundText: {
      fontSize: 20,
      fontWeight: '500',
      marginBottom: 32,
   },
   timerContainer: {
      width: TIMER_SIZE,
      height: TIMER_SIZE,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 32,
   },
   progressRing: {
      position: 'absolute',
      width: TIMER_SIZE,
      height: TIMER_SIZE,
      borderRadius: TIMER_SIZE / 2,
      borderWidth: 12,
      justifyContent: 'center',
      alignItems: 'center',
   },
   progressBackground: {
      width: TIMER_SIZE - 24,
      height: TIMER_SIZE - 24,
      borderRadius: (TIMER_SIZE - 24) / 2,
      overflow: 'hidden',
   },
   progressFill: {
      width: '100%',
      height: '50%',
      position: 'absolute',
      top: 0,
      left: 0,
      transformOrigin: 'center bottom',
   },
   timerText: {
      fontWeight: 'bold',
      fontVariant: ['tabular-nums'],
   },
   nextPhaseText: {
      fontSize: 18,
      marginBottom: 48,
   },
   controls: {
      width: '100%',
      maxWidth: 400,
      gap: 16,
   },
   controlButton: {
      width: '100%',
   },
});
