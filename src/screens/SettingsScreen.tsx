import React from 'react';
import {
   View,
   Text,
   StyleSheet,
   ScrollView,
   TouchableOpacity,
} from 'react-native';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';
import { Switch } from '../components/Switch';

export const SettingsScreen: React.FC = () => {
   const { settings, updateSettings } = useSettings();
   const theme = settings.theme;

   const renderSection = (title: string) => (
      <Text style={[styles.sectionTitle, { color: COLORS.textSecondary[theme] }]}>
         {title}
      </Text>
   );

   const renderOptionRow = (
      label: string,
      value: string,
      onPress: () => void
   ) => (
      <TouchableOpacity
         style={[styles.optionRow, { backgroundColor: COLORS.surface[theme] }]}
         onPress={onPress}
      >
         <Text style={[styles.optionLabel, { color: COLORS.text[theme] }]}>
            {label}
         </Text>
         <Text style={[styles.optionValue, { color: COLORS.textSecondary[theme] }]}>
            {value}
         </Text>
      </TouchableOpacity>
   );

   return (
      <View style={[styles.container, { backgroundColor: COLORS.background[theme] }]}>
         <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
         >
            {/* Audio */}
            {renderSection('AUDIO')}
            <View style={[styles.section, { backgroundColor: COLORS.surface[theme] }]}>
               <Switch
                  label="Audio"
                  value={settings.audioEnabled}
                  onChange={(value) => updateSettings({ audioEnabled: value })}
                  description="Reproducir sonido al cambiar de fase"
               />

               <View style={styles.divider} />

               <TouchableOpacity
                  style={styles.settingRow}
                  onPress={() => {
                     updateSettings({
                        audioType: settings.audioType === 'beep' ? 'bell' : 'beep',
                     });
                  }}
                  disabled={!settings.audioEnabled}
               >
                  <View style={styles.settingTextContainer}>
                     <Text
                        style={[
                           styles.settingLabel,
                           { color: COLORS.text[theme] },
                           !settings.audioEnabled && styles.disabledText,
                        ]}
                     >
                        Tipo de sonido
                     </Text>
                  </View>
                  <Text
                     style={[
                        styles.settingValue,
                        { color: COLORS.textSecondary[theme] },
                        !settings.audioEnabled && styles.disabledText,
                     ]}
                  >
                     {settings.audioType === 'beep' ? 'Beep' : 'Campana'}
                  </Text>
               </TouchableOpacity>
            </View>

            {/* Vibración */}
            {renderSection('VIBRACIÓN')}
            <View style={[styles.section, { backgroundColor: COLORS.surface[theme] }]}>
               <Switch
                  label="Vibración"
                  value={settings.vibrationEnabled}
                  onChange={(value) => updateSettings({ vibrationEnabled: value })}
                  description="Vibrar al cambiar de fase"
               />
            </View>

            {/* Pantalla */}
            {renderSection('PANTALLA')}
            <View style={[styles.section, { backgroundColor: COLORS.surface[theme] }]}>
               <Switch
                  label="Mantener pantalla encendida"
                  value={settings.keepScreenOn}
                  onChange={(value) => updateSettings({ keepScreenOn: value })}
                  description="La pantalla no se apagará durante el entrenamiento"
               />

               <View style={styles.divider} />

               <TouchableOpacity
                  style={styles.settingRow}
                  onPress={() => {
                     updateSettings({
                        timerTextSize: settings.timerTextSize === 'normal' ? 'large' : 'normal',
                     });
                  }}
               >
                  <View style={styles.settingTextContainer}>
                     <Text style={[styles.settingLabel, { color: COLORS.text[theme] }]}>
                        Tamaño del temporizador
                     </Text>
                  </View>
                  <Text style={[styles.settingValue, { color: COLORS.textSecondary[theme] }]}>
                     {settings.timerTextSize === 'normal' ? 'Normal' : 'Grande'}
                  </Text>
               </TouchableOpacity>
            </View>

            {/* Tema */}
            {renderSection('APARIENCIA')}
            <View style={[styles.section, { backgroundColor: COLORS.surface[theme] }]}>
               <TouchableOpacity
                  style={styles.settingRow}
                  onPress={() => {
                     updateSettings({
                        theme: settings.theme === 'light' ? 'dark' : 'light',
                     });
                  }}
               >
                  <View style={styles.settingTextContainer}>
                     <Text style={[styles.settingLabel, { color: COLORS.text[theme] }]}>
                        Tema
                     </Text>
                  </View>
                  <Text style={[styles.settingValue, { color: COLORS.textSecondary[theme] }]}>
                     {settings.theme === 'light' ? 'Claro' : 'Oscuro'}
                  </Text>
               </TouchableOpacity>
            </View>

            {/* Cuenta regresiva */}
            {renderSection('AVANZADO')}
            <View style={[styles.section, { backgroundColor: COLORS.surface[theme] }]}>
               <Switch
                  label="Cuenta regresiva últimos 3s"
                  value={settings.countdownLastSeconds}
                  onChange={(value) => updateSettings({ countdownLastSeconds: value })}
                  description="Reproducir beep en los últimos 3 segundos"
               />
            </View>

            {/* Info */}
            <View style={styles.infoContainer}>
               <Text style={[styles.infoText, { color: COLORS.textSecondary[theme] }]}>
                  Roll Timer v1.0.0
               </Text>
               <Text style={[styles.infoText, { color: COLORS.textSecondary[theme] }]}>
                  Temporizador para BJJ
               </Text>
            </View>
         </ScrollView>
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
   sectionTitle: {
      fontSize: 14,
      fontWeight: '600',
      marginTop: 20,
      marginBottom: 8,
      marginLeft: 4,
      letterSpacing: 0.5,
   },
   section: {
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
   },
   settingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
      minHeight: 56,
   },
   settingTextContainer: {
      flex: 1,
      marginRight: 16,
   },
   settingLabel: {
      fontSize: 16,
      fontWeight: '500',
   },
   settingValue: {
      fontSize: 16,
   },
   divider: {
      height: 1,
      backgroundColor: 'rgba(128, 128, 128, 0.2)',
      marginVertical: 8,
   },
   disabledText: {
      opacity: 0.4,
   },
   optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      borderRadius: 12,
      marginBottom: 8,
   },
   optionLabel: {
      fontSize: 16,
      fontWeight: '500',
   },
   optionValue: {
      fontSize: 16,
   },
   infoContainer: {
      marginTop: 32,
      alignItems: 'center',
   },
   infoText: {
      fontSize: 14,
      marginBottom: 4,
   },
});
