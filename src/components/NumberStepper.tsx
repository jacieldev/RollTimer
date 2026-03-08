import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';

interface NumberStepperProps {
   label: string;
   value: number;
   onChange: (value: number) => void;
   min?: number;
   max?: number;
   step?: number;
}

export const NumberStepper: React.FC<NumberStepperProps> = ({
   label,
   value,
   onChange,
   min = 1,
   max = 99,
   step = 1,
}) => {
   const { settings } = useSettings();
   const theme = settings.theme;

   const increment = () => {
      if (value < max) {
         onChange(value + step);
      }
   };

   const decrement = () => {
      if (value > min) {
         onChange(value - step);
      }
   };

   return (
      <View style={styles.container}>
         <Text style={[styles.label, { color: COLORS.text[theme] }]}>{label}</Text>
         <View style={styles.stepperContainer}>
            <TouchableOpacity
               style={[
                  styles.button,
                  {
                     backgroundColor: COLORS.surface[theme],
                     borderColor: COLORS.border[theme],
                     opacity: value <= min ? 0.5 : 1,
                  },
               ]}
               onPress={decrement}
               disabled={value <= min}
            >
               <Text style={[styles.buttonText, { color: COLORS.text[theme] }]}>−</Text>
            </TouchableOpacity>

            <View
               style={[
                  styles.valueContainer,
                  {
                     backgroundColor: COLORS.surface[theme],
                     borderColor: COLORS.border[theme],
                  },
               ]}
            >
               <Text style={[styles.value, { color: COLORS.text[theme] }]}>{value}</Text>
            </View>

            <TouchableOpacity
               style={[
                  styles.button,
                  {
                     backgroundColor: COLORS.surface[theme],
                     borderColor: COLORS.border[theme],
                     opacity: value >= max ? 0.5 : 1,
                  },
               ]}
               onPress={increment}
               disabled={value >= max}
            >
               <Text style={[styles.buttonText, { color: COLORS.text[theme] }]}>+</Text>
            </TouchableOpacity>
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
   stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
   },
   button: {
      width: 56,
      height: 56,
      borderRadius: 12,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
   },
   buttonText: {
      fontSize: 32,
      fontWeight: '300',
   },
   valueContainer: {
      flex: 1,
      paddingVertical: 16,
      paddingHorizontal: 24,
      borderRadius: 12,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
   },
   value: {
      fontSize: 28,
      fontWeight: '600',
   },
});
