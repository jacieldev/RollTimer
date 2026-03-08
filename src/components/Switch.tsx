import React from 'react';
import { View, Text, Switch as RNSwitch, StyleSheet, Platform } from 'react-native';
import { useSettings } from '../contexts/SettingsContext';
import { COLORS } from '../constants/defaults';

interface SwitchProps {
   label: string;
   value: boolean;
   onChange: (value: boolean) => void;
   description?: string;
}

export const Switch: React.FC<SwitchProps> = ({ label, value, onChange, description }) => {
   const { settings } = useSettings();
   const theme = settings.theme;

   return (
      <View style={styles.container}>
         <View style={styles.textContainer}>
            <Text style={[styles.label, { color: COLORS.text[theme] }]}>{label}</Text>
            {description && (
               <Text style={[styles.description, { color: COLORS.textSecondary[theme] }]}>
                  {description}
               </Text>
            )}
         </View>
         <RNSwitch
            value={value}
            onValueChange={onChange}
            trackColor={{
               false: theme === 'dark' ? '#555' : '#ccc',
               true: '#4CAF50',
            }}
            thumbColor={Platform.OS === 'ios' ? '#fff' : value ? '#fff' : '#f4f3f4'}
         />
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
      minHeight: 56,
   },
   textContainer: {
      flex: 1,
      marginRight: 16,
   },
   label: {
      fontSize: 16,
      fontWeight: '500',
   },
   description: {
      fontSize: 14,
      marginTop: 4,
   },
});
