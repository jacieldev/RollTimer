import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';
import { formatTime } from '../utils/helpers';

interface TimeInputProps {
   label: string;
   value: number; // en segundos
   onChange: (seconds: number) => void;
   min?: number;
   max?: number;
}

export const TimeInput: React.FC<TimeInputProps> = ({
   label,
   value,
   onChange,
   min = 0,
   max = 3599, // 59:59
}) => {
   const { settings } = useSettings();
   const theme = settings.theme;

   const [isEditing, setIsEditing] = useState(false);
   const [tempValue, setTempValue] = useState('');

   const handlePress = () => {
      setIsEditing(true);
      setTempValue(formatTime(value));
   };

   const handleBlur = () => {
      setIsEditing(false);

      // Parse the input
      const parts = tempValue.split(':');
      if (parts.length === 2) {
         const mins = parseInt(parts[0]) || 0;
         const secs = parseInt(parts[1]) || 0;
         let totalSeconds = mins * 60 + secs;

         // Validate
         totalSeconds = Math.max(min, Math.min(max, totalSeconds));
         onChange(totalSeconds);
      }
   };

   const increment = (amount: number) => {
      const newValue = Math.min(max, value + amount);
      onChange(newValue);
   };

   const decrement = (amount: number) => {
      const newValue = Math.max(min, value - amount);
      onChange(newValue);
   };

   return (
      <View style={styles.container}>
         <Text style={[styles.label, { color: COLORS.text[theme] }]}>{label}</Text>
         <View style={styles.inputContainer}>
            <View style={styles.buttonGroup}>
               <TouchableOpacity
                  style={[styles.adjustButton, { backgroundColor: COLORS.surface[theme] }]}
                  onPress={() => decrement(60)}
               >
                  <Text style={[styles.adjustButtonText, { color: COLORS.text[theme] }]}>-1m</Text>
               </TouchableOpacity>
               <TouchableOpacity
                  style={[styles.adjustButton, { backgroundColor: COLORS.surface[theme] }]}
                  onPress={() => decrement(1)}
               >
                  <Text style={[styles.adjustButtonText, { color: COLORS.text[theme] }]}>-1s</Text>
               </TouchableOpacity>
            </View>

            {isEditing ? (
               <TextInput
                  style={[
                     styles.input,
                     {
                        backgroundColor: COLORS.surface[theme],
                        borderColor: COLORS.border[theme],
                        color: COLORS.text[theme],
                     },
                  ]}
                  value={tempValue}
                  onChangeText={setTempValue}
                  onBlur={handleBlur}
                  keyboardType="numeric"
                  autoFocus
                  selectTextOnFocus
               />
            ) : (
               <TouchableOpacity
                  style={[
                     styles.input,
                     {
                        backgroundColor: COLORS.surface[theme],
                        borderColor: COLORS.border[theme],
                     },
                  ]}
                  onPress={handlePress}
               >
                  <Text style={[styles.inputText, { color: COLORS.text[theme] }]}>
                     {formatTime(value)}
                  </Text>
               </TouchableOpacity>
            )}

            <View style={styles.buttonGroup}>
               <TouchableOpacity
                  style={[styles.adjustButton, { backgroundColor: COLORS.surface[theme] }]}
                  onPress={() => increment(1)}
               >
                  <Text style={[styles.adjustButtonText, { color: COLORS.text[theme] }]}>+1s</Text>
               </TouchableOpacity>
               <TouchableOpacity
                  style={[styles.adjustButton, { backgroundColor: COLORS.surface[theme] }]}
                  onPress={() => increment(60)}
               >
                  <Text style={[styles.adjustButtonText, { color: COLORS.text[theme] }]}>+1m</Text>
               </TouchableOpacity>
            </View>
         </View>
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      marginVertical: 12,
   },
   label: {
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 8,
   },
   inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
   },
   buttonGroup: {
      gap: 4,
   },
   adjustButton: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 8,
      minWidth: 50,
      alignItems: 'center',
   },
   adjustButtonText: {
      fontSize: 14,
      fontWeight: '500',
   },
   input: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      borderWidth: 1,
      minHeight: 48,
      justifyContent: 'center',
      alignItems: 'center',
   },
   inputText: {
      fontSize: 24,
      fontWeight: '600',
   },
});
