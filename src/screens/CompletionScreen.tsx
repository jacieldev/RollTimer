import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';
import { Button } from '../components/Button';
import { formatTime } from '../utils/helpers';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Completion'>;
type ScreenRouteProp = RouteProp<RootStackParamList, 'Completion'>;

export const CompletionScreen: React.FC = () => {
   const navigation = useNavigation<NavigationProp>();
   const route = useRoute<ScreenRouteProp>();
   const { config, totalDuration } = route.params;
   const { settings } = useSettings();
   const theme = settings.theme;

   const handleRepeat = () => {
      navigation.replace('Timer', { config });
   };

   const handleBackToConfig = () => {
      navigation.navigate('Main');
   };

   return (
      <View style={[styles.container, { backgroundColor: COLORS.background[theme] }]}>
         <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
         >
            {/* Icono de completado */}
            <View style={[styles.iconContainer, { backgroundColor: COLORS.round[theme] }]}>
               <Text style={styles.iconText}>✓</Text>
            </View>

            {/* Mensaje principal */}
            <Text style={[styles.title, { color: COLORS.text[theme] }]}>
               ¡Rutina completada!
            </Text>

            <Text style={[styles.subtitle, { color: COLORS.textSecondary[theme] }]}>
               Excelente trabajo
            </Text>

            {/* Resumen */}
            <View style={[styles.summaryContainer, { backgroundColor: COLORS.surface[theme] }]}>
               <Text style={[styles.summaryTitle, { color: COLORS.text[theme] }]}>
                  Resumen
               </Text>

               <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: COLORS.textSecondary[theme] }]}>
                     Preparación:
                  </Text>
                  <Text style={[styles.summaryValue, { color: COLORS.text[theme] }]}>
                     {config.preparation}s
                  </Text>
               </View>

               <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: COLORS.textSecondary[theme] }]}>
                     Duración del round:
                  </Text>
                  <Text style={[styles.summaryValue, { color: COLORS.text[theme] }]}>
                     {formatTime(config.roundDuration)}
                  </Text>
               </View>

               <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: COLORS.textSecondary[theme] }]}>
                     Descanso:
                  </Text>
                  <Text style={[styles.summaryValue, { color: COLORS.text[theme] }]}>
                     {formatTime(config.restDuration)}
                  </Text>
               </View>

               <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: COLORS.textSecondary[theme] }]}>
                     Rounds totales:
                  </Text>
                  <Text style={[styles.summaryValue, { color: COLORS.text[theme] }]}>
                     {config.numberOfRounds}
                  </Text>
               </View>

               <View style={[styles.summaryRow, styles.summaryRowTotal]}>
                  <Text style={[styles.summaryLabel, styles.summaryLabelTotal, { color: COLORS.text[theme] }]}>
                     Duración total:
                  </Text>
                  <Text style={[styles.summaryValue, styles.summaryValueTotal, { color: COLORS.round[theme] }]}>
                     {formatTime(totalDuration)}
                  </Text>
               </View>
            </View>

            {/* Botones */}
            <View style={styles.buttonContainer}>
               <Button
                  title="Repetir"
                  onPress={handleRepeat}
                  variant="primary"
                  style={styles.button}
               />
               <Button
                  title="Volver a configurar"
                  onPress={handleBackToConfig}
                  variant="secondary"
                  style={styles.button}
               />
            </View>
         </ScrollView>
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
   },
   content: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
   },
   iconContainer: {
      width: 100,
      height: 100,
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 24,
   },
   iconText: {
      fontSize: 60,
      color: '#fff',
      fontWeight: 'bold',
   },
   title: {
      fontSize: 32,
      fontWeight: 'bold',
      marginBottom: 8,
      textAlign: 'center',
   },
   subtitle: {
      fontSize: 18,
      marginBottom: 32,
      textAlign: 'center',
   },
   summaryContainer: {
      width: '100%',
      maxWidth: 400,
      padding: 24,
      borderRadius: 16,
      marginBottom: 32,
   },
   summaryTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 16,
   },
   summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(128, 128, 128, 0.2)',
   },
   summaryRowTotal: {
      borderBottomWidth: 0,
      marginTop: 8,
      paddingTop: 16,
      borderTopWidth: 2,
      borderTopColor: 'rgba(128, 128, 128, 0.3)',
   },
   summaryLabel: {
      fontSize: 16,
   },
   summaryLabelTotal: {
      fontWeight: '600',
      fontSize: 18,
   },
   summaryValue: {
      fontSize: 16,
      fontWeight: '500',
   },
   summaryValueTotal: {
      fontWeight: 'bold',
      fontSize: 20,
   },
   buttonContainer: {
      width: '100%',
      maxWidth: 400,
      gap: 16,
   },
   button: {
      width: '100%',
   },
});
