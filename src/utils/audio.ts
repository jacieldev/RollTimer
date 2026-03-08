import * as Haptics from 'expo-haptics';

// Audio se carga dinámicamente para evitar errores si no está disponible
let Audio: any = null;
let audioAvailable = false;

export const initializeAudio = async () => {
   try {
      // Intentar cargar expo-av dinámicamente
      // @ts-expect-error - expo-av es opcional y puede no estar instalado
      const expoAv = await import('expo-av');
      Audio = expoAv.Audio;

      await Audio.setAudioModeAsync({
         playsInSilentModeIOS: true,
         staysActiveInBackground: false,
      });

      audioAvailable = true;
      console.log('Audio inicializado correctamente');
   } catch (error) {
      console.log('Audio no disponible - solo se usará vibración');
      audioAvailable = false;
   }
};

export const playBeep = async () => {
   if (!audioAvailable || !Audio) {
      console.log('🔊 Beep! (audio no disponible)');
      return;
   }

   try {
      const { sound } = await Audio.Sound.createAsync(
         { uri: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0KFWe86+uEPAoUXrTp66hVFApGn+DyvmwhBjiO1O/Rfz0K' },
         { shouldPlay: true }
      );

      await sound.playAsync();

      sound.setOnPlaybackStatusUpdate((status: any) => {
         if (status.isLoaded && status.didJustFinish) {
            sound.unloadAsync();
         }
      });
   } catch (error) {
      console.log('Error reproduciendo beep:', error);
   }
};

export const playBell = async () => {
   if (!audioAvailable) {
      console.log('🔔 Bell! (audio no disponible)');
      return;
   }

   try {
      await playBeep();
   } catch (error) {
      console.log('Error reproduciendo campana:', error);
   }
};

export const vibrate = async (duration: number = 200) => {
   try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
   } catch (error) {
      console.log('Error vibrando:', error);
   }
};

export const vibratePattern = async () => {
   try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
   } catch (error) {
      console.log('Error vibrando con patrón:', error);
   }
};

export const cleanupAudio = async () => {
   // No hay nada que limpiar en esta implementación
   console.log('Audio limpiado');
};
