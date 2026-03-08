import React, { useState, useEffect, useCallback } from 'react';
import {
   View,
   Text,
   StyleSheet,
   FlatList,
   TouchableOpacity,
   Alert,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Preset } from '../types';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';
import { Button } from '../components/Button';
import { loadPresets, savePresets } from '../utils/storage';
import { formatTime } from '../utils/helpers';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const PresetsScreen: React.FC = () => {
   const navigation = useNavigation<NavigationProp>();
   const { settings } = useSettings();
   const theme = settings.theme;

   const [presets, setPresets] = useState<Preset[]>([]);
   const [isLoading, setIsLoading] = useState(true);

   useFocusEffect(
      useCallback(() => {
         loadPresetsData();
      }, [])
   );

   const loadPresetsData = async () => {
      setIsLoading(true);
      const loadedPresets = await loadPresets();
      setPresets(loadedPresets);
      setIsLoading(false);
   };

   const handleUsePreset = (preset: Preset) => {
      navigation.navigate('Timer', { config: preset.config });
   };

   const handleDeletePreset = (preset: Preset) => {
      Alert.alert(
         'Eliminar preset',
         `¿Estás seguro de que quieres eliminar "${preset.name}"?`,
         [
            { text: 'Cancelar', style: 'cancel' },
            {
               text: 'Eliminar',
               style: 'destructive',
               onPress: async () => {
                  const updatedPresets = presets.filter((p) => p.id !== preset.id);
                  await savePresets(updatedPresets);
                  setPresets(updatedPresets);
               },
            },
         ]
      );
   };

   const renderPreset = ({ item }: { item: Preset }) => (
      <View style={[styles.presetCard, { backgroundColor: COLORS.surface[theme] }]}>
         <View style={styles.presetHeader}>
            <Text style={[styles.presetName, { color: COLORS.text[theme] }]}>
               {item.name}
            </Text>
         </View>

         <View style={styles.presetDetails}>
            <View style={styles.presetDetailRow}>
               <Text style={[styles.presetDetailLabel, { color: COLORS.textSecondary[theme] }]}>
                  Preparación:
               </Text>
               <Text style={[styles.presetDetailValue, { color: COLORS.text[theme] }]}>
                  {item.config.preparation}s
               </Text>
            </View>

            <View style={styles.presetDetailRow}>
               <Text style={[styles.presetDetailLabel, { color: COLORS.textSecondary[theme] }]}>
                  Round:
               </Text>
               <Text style={[styles.presetDetailValue, { color: COLORS.text[theme] }]}>
                  {formatTime(item.config.roundDuration)}
               </Text>
            </View>

            <View style={styles.presetDetailRow}>
               <Text style={[styles.presetDetailLabel, { color: COLORS.textSecondary[theme] }]}>
                  Descanso:
               </Text>
               <Text style={[styles.presetDetailValue, { color: COLORS.text[theme] }]}>
                  {formatTime(item.config.restDuration)}
               </Text>
            </View>

            <View style={styles.presetDetailRow}>
               <Text style={[styles.presetDetailLabel, { color: COLORS.textSecondary[theme] }]}>
                  Rounds:
               </Text>
               <Text style={[styles.presetDetailValue, { color: COLORS.text[theme] }]}>
                  {item.config.numberOfRounds}
               </Text>
            </View>
         </View>

         <View style={styles.presetActions}>
            <Button
               title="Usar"
               onPress={() => handleUsePreset(item)}
               variant="primary"
               style={styles.presetButton}
            />
            <Button
               title="Eliminar"
               onPress={() => handleDeletePreset(item)}
               variant="danger"
               style={styles.presetButton}
            />
         </View>
      </View>
   );

   const renderEmpty = () => (
      <View style={styles.emptyContainer}>
         <Text style={[styles.emptyIcon, { color: COLORS.textSecondary[theme] }]}>
            📋
         </Text>
         <Text style={[styles.emptyTitle, { color: COLORS.text[theme] }]}>
            No hay presets guardados
         </Text>
         <Text style={[styles.emptyDescription, { color: COLORS.textSecondary[theme] }]}>
            Guarda tus configuraciones favoritas desde la pantalla de configuración
         </Text>
      </View>
   );

   return (
      <View style={[styles.container, { backgroundColor: COLORS.background[theme] }]}>
         <FlatList
            data={presets}
            renderItem={renderPreset}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={renderEmpty}
            showsVerticalScrollIndicator={false}
         />
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
   },
   listContent: {
      padding: 20,
   },
   presetCard: {
      borderRadius: 16,
      padding: 20,
      marginBottom: 16,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
   },
   presetHeader: {
      marginBottom: 16,
   },
   presetName: {
      fontSize: 22,
      fontWeight: 'bold',
   },
   presetDetails: {
      marginBottom: 16,
   },
   presetDetailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 8,
   },
   presetDetailLabel: {
      fontSize: 16,
   },
   presetDetailValue: {
      fontSize: 16,
      fontWeight: '500',
   },
   presetActions: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 8,
   },
   presetButton: {
      flex: 1,
   },
   emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 80,
      paddingHorizontal: 40,
   },
   emptyIcon: {
      fontSize: 64,
      marginBottom: 16,
   },
   emptyTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      textAlign: 'center',
   },
   emptyDescription: {
      fontSize: 16,
      textAlign: 'center',
      lineHeight: 24,
   },
});
