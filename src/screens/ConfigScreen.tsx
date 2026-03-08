import React, { useState, useEffect } from 'react';
import {
   View,
   Text,
   StyleSheet,
   ScrollView,
   Alert,
   TextInput,
   Modal,
   KeyboardAvoidingView,
   Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, TimerConfig, Preset } from '../types';
import { useSettings } from '../contexts/SettingsContext';
import { DEFAULT_CONFIG, COLORS } from '../constants/defaults';
import { Button } from '../components/Button';
import { TimeInput } from '../components/TimeInput';
import { NumberStepper } from '../components/NumberStepper';
import { Switch } from '../components/Switch';
import { loadPresets, savePresets, loadLastConfig, saveLastConfig } from '../utils/storage';
import { generateId } from '../utils/helpers';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

export const ConfigScreen: React.FC = () => {
   const navigation = useNavigation<NavigationProp>();
   const { settings } = useSettings();
   const theme = settings.theme;

   const [config, setConfig] = useState<TimerConfig>(DEFAULT_CONFIG);
   const [showSavePresetModal, setShowSavePresetModal] = useState(false);
   const [presetName, setPresetName] = useState('');

   useEffect(() => {
      // Cargar última configuración al iniciar
      const loadLastUsedConfig = async () => {
         const lastConfig = await loadLastConfig();
         if (lastConfig) {
            setConfig(lastConfig);
         }
      };
      loadLastUsedConfig();
   }, []);

   const handleStart = async () => {
      // Validar configuración
      if (config.roundDuration === 0) {
         Alert.alert('Error', 'La duración del round debe ser mayor a 00:00');
         return;
      }

      if (config.numberOfRounds < 1) {
         Alert.alert('Error', 'Debe haber al menos 1 round');
         return;
      }

      // Guardar última configuración
      await saveLastConfig(config);

      // Navegar a la pantalla del timer
      navigation.navigate('Timer', { config });
   };

   const handleSavePreset = async () => {
      if (!presetName.trim()) {
         Alert.alert('Error', 'Por favor ingresa un nombre para el preset');
         return;
      }

      const newPreset: Preset = {
         id: generateId(),
         name: presetName.trim(),
         config: { ...config },
         createdAt: Date.now(),
      };

      const presets = await loadPresets();
      presets.push(newPreset);
      await savePresets(presets);

      setShowSavePresetModal(false);
      setPresetName('');
      Alert.alert('Éxito', 'Preset guardado correctamente');
   };

   const handleReset = () => {
      Alert.alert(
         'Restablecer configuración',
         '¿Deseas restablecer todos los valores a sus valores por defecto?',
         [
            { text: 'Cancelar', style: 'cancel' },
            {
               text: 'Restablecer',
               style: 'destructive',
               onPress: () => setConfig(DEFAULT_CONFIG),
            },
         ]
      );
   };

   return (
      <View style={[styles.container, { backgroundColor: COLORS.background[theme] }]}>
         <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
         >
            <Text style={[styles.title, { color: COLORS.text[theme] }]}>
               Configurar rounds
            </Text>

            <View style={styles.form}>
               <NumberStepper
                  label="Preparación (segundos)"
                  value={config.preparation}
                  onChange={(value) => setConfig({ ...config, preparation: value })}
                  min={0}
                  max={60}
               />

               <TimeInput
                  label="Duración del round (mm:ss)"
                  value={config.roundDuration}
                  onChange={(value) => setConfig({ ...config, roundDuration: value })}
                  min={1}
               />

               <TimeInput
                  label="Descanso (mm:ss)"
                  value={config.restDuration}
                  onChange={(value) => setConfig({ ...config, restDuration: value })}
                  min={0}
               />

               <NumberStepper
                  label="Número de rounds"
                  value={config.numberOfRounds}
                  onChange={(value) => setConfig({ ...config, numberOfRounds: value })}
                  min={1}
                  max={99}
               />

               <View style={styles.switchContainer}>
                  <Switch
                     label="Descanso después del último round"
                     value={config.restAfterLastRound}
                     onChange={(value) => setConfig({ ...config, restAfterLastRound: value })}
                  />
               </View>
            </View>

            <View style={styles.buttonContainer}>
               <Button
                  title="Iniciar"
                  onPress={handleStart}
                  variant="primary"
                  style={styles.primaryButton}
               />

               <View style={styles.secondaryButtons}>
                  <Button
                     title="Guardar preset"
                     onPress={() => setShowSavePresetModal(true)}
                     variant="secondary"
                     style={styles.secondaryButton}
                  />
                  <Button
                     title="Restablecer"
                     onPress={handleReset}
                     variant="tertiary"
                     style={styles.secondaryButton}
                  />
               </View>
            </View>
         </ScrollView>

         {/* Modal para guardar preset */}
         <Modal
            visible={showSavePresetModal}
            transparent
            animationType="fade"
            onRequestClose={() => setShowSavePresetModal(false)}
         >
            <KeyboardAvoidingView
               behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
               style={styles.modalOverlay}
            >
               <View
                  style={[
                     styles.modalContent,
                     { backgroundColor: COLORS.surface[theme] },
                  ]}
               >
                  <Text style={[styles.modalTitle, { color: COLORS.text[theme] }]}>
                     Guardar preset
                  </Text>
                  <TextInput
                     style={[
                        styles.modalInput,
                        {
                           backgroundColor: COLORS.background[theme],
                           borderColor: COLORS.border[theme],
                           color: COLORS.text[theme],
                        },
                     ]}
                     placeholder="Nombre del preset"
                     placeholderTextColor={COLORS.textSecondary[theme]}
                     value={presetName}
                     onChangeText={setPresetName}
                     autoFocus
                  />
                  <View style={styles.modalButtons}>
                     <Button
                        title="Cancelar"
                        onPress={() => {
                           setShowSavePresetModal(false);
                           setPresetName('');
                        }}
                        variant="tertiary"
                        style={styles.modalButton}
                     />
                     <Button
                        title="Guardar"
                        onPress={handleSavePreset}
                        variant="primary"
                        style={styles.modalButton}
                     />
                  </View>
               </View>
            </KeyboardAvoidingView>
         </Modal>
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
   },
   scrollView: {
      flex: 1,
   },
   scrollContent: {
      padding: 20,
      paddingBottom: 40,
   },
   title: {
      fontSize: 32,
      fontWeight: 'bold',
      marginBottom: 24,
   },
   form: {
      marginBottom: 32,
   },
   switchContainer: {
      marginTop: 8,
   },
   buttonContainer: {
      gap: 16,
   },
   primaryButton: {
      marginBottom: 8,
   },
   secondaryButtons: {
      gap: 12,
   },
   secondaryButton: {
      marginBottom: 4,
   },
   modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
   },
   modalContent: {
      width: '100%',
      maxWidth: 400,
      padding: 24,
      borderRadius: 16,
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
   },
   modalTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 16,
   },
   modalInput: {
      borderWidth: 1,
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      marginBottom: 20,
   },
   modalButtons: {
      flexDirection: 'row',
      gap: 12,
   },
   modalButton: {
      flex: 1,
   },
});
